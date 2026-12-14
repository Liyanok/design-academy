#!/usr/bin/env python3
"""Validate the checked-out canonical source registry. Optional dev QA; requires PyYAML.
Run from any directory: python scripts/validate-source-registry.py
This checks structure, not source reliability, access, rights or approval.
"""
from pathlib import Path
import re
import sys
from collections import Counter

try:
    import yaml
except ImportError:
    sys.exit("PyYAML is required for this optional QA script; no runtime site dependency.")

ROOT = Path(__file__).resolve().parents[1]

class UniqueLoader(yaml.SafeLoader):
    pass

def unique_mapping(loader, node, deep=False):
    result = {}
    for key_node, value_node in node.value:
        key = loader.construct_object(key_node, deep=deep)
        if key in result:
            raise ValueError(f"duplicate YAML key: {key!r}")
        result[key] = loader.construct_object(value_node, deep=deep)
    return result

UniqueLoader.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, unique_mapping)

def check():
    data = yaml.load((ROOT / "sources/registry.yaml").read_text(encoding="utf-8"), Loader=UniqueLoader)
    sources = data["sources"]
    coverage = data["coverage"]
    errors = []
    ids = [r["id"] for r in sources]
    if len(ids) != len(set(ids)):
        errors.append("duplicate R IDs")
    known = {r["id"]: r for r in sources}
    cluster_ids = [c["knowledge_id"] for c in coverage]
    map_ids = re.findall(r"^\| ((?:HF|UR|PD|UI|CX|AX|CW|LS|X)-\d+) \|", (ROOT / "knowledge/knowledge-map.md").read_text(encoding="utf-8"), re.M)
    if len(cluster_ids) != len(set(cluster_ids)) or set(cluster_ids) != set(map_ids):
        errors.append("coverage IDs differ from knowledge map")
    cov = {c["knowledge_id"]: c["source_ids"] for c in coverage}
    required = "title author url evidence_type scope limitations access license review_status review_date review_depth priority language level learner_use ai_use published approval_status review_due knowledge_ids".split()
    review_enum = {"discovered", "screened", "full_text_reviewed", "critically_appraised", "unavailable", "excluded"}
    approval_enum = {"draft", "in_review", "approved", "needs_update", "deprecated"}
    urls = []
    titles = []
    for r in sources:
        rid = r["id"]
        if any(k not in r or r[k] is None or r[k] == "" for k in required):
            errors.append(f"{rid}: missing metadata")
        if r["review_status"] not in review_enum or r["approval_status"] not in approval_enum:
            errors.append(f"{rid}: invalid status")
        if not isinstance(r["knowledge_ids"], list) or len(r["knowledge_ids"]) != len(set(r["knowledge_ids"])):
            errors.append(f"{rid}: invalid knowledge_ids")
        for k in r["knowledge_ids"]:
            if rid not in cov.get(k, []):
                errors.append(f"{rid}: missing reciprocal {k}")
        url = re.sub(r"^http:", "https:", str(r["url"])).rstrip("/").lower()
        url = re.sub(r"[?&](?:utm_[^=]+|locale)=[^&]+", "", url)
        urls.append(url)
        titles.append("".join(c for c in str(r["title"]).lower() if c.isalnum()))
    for k, refs in cov.items():
        if not isinstance(refs, list) or not refs or len(refs) != len(set(refs)):
            errors.append(f"{k}: empty or duplicate coverage")
            continue
        for rid in refs:
            if rid not in known or k not in known[rid]["knowledge_ids"]:
                errors.append(f"{k}: unresolved reciprocal {rid}")
    for label, vals in (("URL", urls), ("title", titles)):
        for value, n in Counter(vals).items():
            if n > 1:
                errors.append(f"normalized duplicate {label}: {value}")
    aliases = (ROOT / "sources/alias-reconciliation.md").read_text(encoding="utf-8")
    alias_ids = []
    for line in aliases.splitlines():
        if re.match(r"^\| [\w-]+-S\d+ \|", line):
            alias_ids.append(line.split("|")[1].strip())
            refs = re.findall(r"R\d+", line.split("|")[2])
            if not refs or any(r not in known for r in refs):
                errors.append(f"unresolved alias: {line}")
    if not alias_ids or len(alias_ids) != len(set(alias_ids)):
        errors.append("missing or duplicate source aliases")

    index = (ROOT / "sources/registry.md").read_text(encoding="utf-8")
    rows = re.findall(r"^\| (R\d+) \| \[(.*?)\]\((.*?)\) \| (.*) \|$", index, re.M)
    if Counter(row[0] for row in rows) != Counter(ids):
        errors.append("registry.md source IDs differ from YAML")
    for rid, title, url, tail in rows:
        if rid not in known:
            continue
        r = known[rid]
        fields = [r["title"], r["url"], r["author"], r["priority"], ", ".join(r["knowledge_ids"]),
                  r["review_status"], r["approval_status"], r["language"], str(r["review_due"])]
        if [title, url, *tail.split(" | ")] != fields:
            errors.append(f"{rid}: registry.md metadata differs from YAML")

    # The resource map is a dated shortlist, not a manifest of delivered links.
    mapped = yaml.load((ROOT / "sources/learner-resource-map.yaml").read_text(encoding="utf-8"),
                       Loader=UniqueLoader)["units"]
    unit_ids = [unit["unit_id"] for unit in mapped]
    if not unit_ids or len(unit_ids) != len(set(unit_ids)):
        errors.append("missing or duplicate mapped units")
    for unit in mapped:
        candidates = [item["source_id"] for item in unit["learner_candidates"]]
        for refs in (candidates, unit["mentor_reference_ids"]):
            if len(refs) != len(set(refs)) or any(ref not in known for ref in refs):
                errors.append(f"{unit['unit_id']}: duplicate or unknown reference within role")
    if errors:
        print("\n".join(errors))
        return 1
    print(f"PASS: {len(sources)} source IDs, {len(coverage)} coverage clusters, {len(alias_ids)} aliases, {len(mapped)} units; structural QA only.")
    return 0

if __name__ == "__main__":
    sys.exit(check())
