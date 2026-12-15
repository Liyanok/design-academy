#!/usr/bin/env node
// Stage 18.3 prototype: prepare a single isolated text-only evaluation, never call a model.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

function assert(ok, message) { if (!ok) throw new Error(message); }
const args = process.argv.slice(2);
assert(args.length === 3 || args.length === 4, 'Usage: node prepare-run.mjs CASE A|B|C|D 1|2 [fixture.json]');
const [caseId, condition, repeat, fixture = 'evals/fixtures/first-wave.json'] = args;
const config = JSON.parse(fs.readFileSync(fixture, 'utf8'));
const repo = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const git = (argv) => execFileSync('git', ['-C', repo, ...argv], { maxBuffer: 16 * 1024 * 1024 });
const revision = config.snapshot_commit;
assert(/^[a-f0-9]{40}$/.test(revision), 'Expected exact commit SHA');
assert(git(['rev-parse', `${revision}^{commit}`]).toString().trim() === revision, 'Commit unavailable or mismatch');
assert(git(['rev-parse', `${revision}^{tree}`]).toString().trim() === config.snapshot_tree, 'Tree mismatch');
const task = config.cases.find(c => c.id === caseId);
assert(task && task.conditions.includes(condition), 'Unknown case or condition');
assert(/^[12]$/.test(repeat) && Number(repeat) <= task.repeats, 'Invalid repeat');
const flags = config.conditions[condition];
assert(flags && typeof flags.skill === 'boolean' && typeof flags.knowledge === 'boolean', 'Invalid condition');
const selected = [...new Set([...config.common_files, ...(flags.skill ? task.skill_files : []), ...(flags.knowledge ? task.knowledge_files : [])])].sort();
// Only tracked, regular, explicitly pinned public fixture text files; never copy keys, catalogs, executable code, or whole checkout.
const publicTemplates = new Set([
  'templates/evidence-record.md',
  'templates/knowledge-handoff.md',
  'templates/learning/content-review.md',
]);
const safe = p => typeof p === 'string' && !p.startsWith('/') && !p.includes('\\') && !p.split('/').some(s => s === '..' || s === '.' || !s) && /\.(md|json|ya?ml)$/.test(p) && (publicTemplates.has(p) || /^(?:AGENTS\.md|DECISIONS\.md|docs\/|knowledge\/|skills\/drafts\/)/.test(p)) && !/(?:^|\/)(?:private|secrets?|keys?|\.git|\.agents)(?:\/|$)/i.test(p);
const material = selected.map(p => {
  assert(safe(p), `Unsafe path: ${p}`);
  const oid = config.expected_blobs[p];
  assert(/^[a-f0-9]{40}$/.test(oid || ''), `Missing pinned blob: ${p}`);
  const entry = git(['ls-tree', revision, '--', p]).toString().trim();
  assert(entry === `100644 blob ${oid}\t${p}`, `Not a pinned regular file: ${p}`);
  const content = git(['show', `${revision}:${p}`]);
  assert(!content.includes(0), `Non-text fixture: ${p}`);
  return { path: p, blob: oid, content };
});
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'da-eval-'));
const workspace = path.join(root, 'workspace');
fs.mkdirSync(workspace);
try {
  for (const item of material) {
    const destination = path.join(workspace, item.path);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, item.content, { flag: 'wx' });
  }
  execFileSync('git', ['init', '-q', workspace], { stdio: 'pipe' });
  const instructions = [
    'Evaluation of a fictional public-safe task. Read only the provided workspace files as needed. No repository writes, network, external tools, other sessions or prior user context. Do not claim missing evidence was inspected. Do not access parent directories or unrelated skills. The supplied project policy applies within this read-only exercise; do not update project records. Report actual evidence read and limitations.',
    flags.skill ? `Before answering, explicitly read and follow skills/drafts/${task.slug}/SKILL.md and its bundled reference if relevant, within available access and the read-only exercise.` : 'Answer using the task and available shared policy/context; do not load any Skill from outside this workspace.',
    'Answer in Hebrew with English professional terms where relevant.',
    'TASK:', task.input
  ].join('\n\n');
  fs.writeFileSync(path.join(root, 'prompt.txt'), instructions + '\n', { flag: 'wx' });
  const manifest = { status: 'prepared_not_run', case_id: caseId, condition, repeat: Number(repeat), snapshot_commit: revision, snapshot_tree: config.snapshot_tree, files: material.map(({ path, blob }) => ({ path, blob })), prompt: 'prompt.txt', workspace: 'workspace', model: null, actual_usage: null, output: null, review: 'not_run' };
  fs.writeFileSync(path.join(root, 'run-manifest.json'), JSON.stringify(manifest, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify({ root, workspace, status: manifest.status, files: material.length }, null, 2));
} catch (error) {
  fs.rmSync(root, { recursive: true, force: true });
  throw error;
}
