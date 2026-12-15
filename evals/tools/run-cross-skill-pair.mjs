import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline';

const [stage, pair, mode] = process.argv.slice(2);
const suite = process.env.DA_EVAL_SUITE;
const workflowTrial = suite === 'lcd-dcr-0.1.3' || suite === 'lcd-0.1.4';
assert(!suite || workflowTrial, 'Unknown evaluation suite');
const replacement = mode === 'replacement-baseline' || mode === 'replacement-candidate';
assert([undefined, 'prepare', 'check', 'replacement-baseline', 'replacement-candidate'].includes(mode),
  'Unknown run mode');
assert(!replacement || (!workflowTrial && stage === '3' && pair === '8'),
  'The approved replacement applies only to stage 3 pair 8');
const matrixPath = workflowTrial ? `evals/fixtures/${suite}-matrix.json`
  : 'evals/fixtures/cross-skill-0.1.2-matrix.json';
const freeze = workflowTrial ? process.env.DA_EVAL_FREEZE : '366572e';
assert(!workflowTrial || /^[a-f0-9]{40}$/.test(freeze ?? ''), 'Set the exact workflow trial freeze commit');
const matrixText = fs.readFileSync(matrixPath, 'utf8').replace(/\r\n/g, '\n');
const frozen = execFileSync('git', ['show', `${freeze}:${matrixPath}`], { encoding: 'utf8' }).replace(/\r\n/g, '\n');
assert.equal(matrixText, frozen, 'Matrix differs from the frozen commit');
const matrix = JSON.parse(matrixText);
const candidateVersion = suite === 'lcd-0.1.4' ? '014' : workflowTrial ? '013' : '012';
const selected = matrix.stages[Number(stage) - 1]?.slice(2 * (Number(pair) - 1), 2 * Number(pair));
assert(selected?.length === 2 && selected[0].id === selected[1].id,
  'Usage: node evals/tools/run-cross-skill-pair.mjs STAGE PAIR [prepare|check]');
assert(process.env.DA_EVAL_ROOT, 'Set the scratch root');
const root = path.resolve(process.env.DA_EVAL_ROOT);
assert(fs.statSync(root).isDirectory());
const git = (...args) => execFileSync('git', args);
const digest = (bytes, kind = 'sha256') => crypto.createHash(kind).update(bytes).digest('hex');
const blob = bytes => digest(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`), bytes]), 'sha1');
const slotFor = run => `s${stage}-${run.id}-${run.version}-r${run.repeat}`;
const idFor = run => replacement && run === selected[0] ? `${slotFor(run)}-replacement` : slotFor(run);

let failed;
if (replacement) {
  const slot = slotFor(selected[0]);
  const state = path.join(root, slot);
  assert(fs.existsSync(path.join(state, 'started.txt')), 'Missing original start marker');
  failed = JSON.parse(fs.readFileSync(path.join(state, 'record.json'), 'utf8'));
  assert.deepEqual(failed, JSON.parse(fs.readFileSync(`evals/results/cross-skill-runs/${slot}.json`, 'utf8')),
    'Original failed record differs from the published checkpoint');
  assert(failed.exit === 1 && failed.usage === null, 'Expected the documented failed turn');
}

function prepare(run) {
  const task = matrix.cases.find(c => c.id === run.id);
  const state = path.join(root, idFor(run));
  fs.mkdirSync(state, { recursive: true });
  const linked = path.join(state, 'fixture.json');
  if (!fs.existsSync(linked)) {
    const prep = JSON.parse(execFileSync(process.execPath, [
      'evals/tools/prepare-run.mjs', run.id, 'D', String(run.repeat),
      matrixPath,
    ], { env: { ...process.env, TEMP: root }, encoding: 'utf8' }));
    const manifest = JSON.parse(fs.readFileSync(path.join(prep.root, 'run-manifest.json'), 'utf8'));
    for (const skill of manifest.files.filter(file => run.version === candidateVersion && matrix.candidate_blobs[file.path])) {
      const change = git('show', `${matrix.candidate_commit}:${skill.path}`);
      assert.equal(blob(change), matrix.candidate_blobs[skill.path]);
      fs.writeFileSync(path.join(prep.workspace, skill.path), change);
      skill.blob = blob(change);
    }
    fs.writeFileSync(linked, JSON.stringify({ ...prep, manifest }, null, 2), { flag: 'wx' });
  }
  const fixture = JSON.parse(fs.readFileSync(linked, 'utf8'));
  assert.equal(fixture.manifest.case_id, run.id);
  assert.equal(fixture.manifest.repeat, run.repeat);
  assert.equal(fixture.manifest.snapshot_commit, matrix.snapshot_commit);
  const inventory = [...new Set([...matrix.common_files, ...task.skill_files, ...task.knowledge_files])].sort();
  assert.deepEqual(fixture.manifest.files.map(file => file.path).sort(), inventory);
  for (const file of fixture.manifest.files) {
    const expected = run.version === candidateVersion && matrix.candidate_blobs[file.path]
      ? matrix.candidate_blobs[file.path] : matrix.expected_blobs[file.path];
    assert.equal(blob(fs.readFileSync(path.join(fixture.workspace, file.path))), expected);
    assert.equal(file.blob, expected);
  }
  const actual = fs.readdirSync(fixture.workspace, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => path.relative(fixture.workspace, path.join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
    .filter(name => !name.startsWith('.git/')).sort();
  assert.deepEqual(actual, inventory);
  const rubric = fs.readFileSync(task.rubric_path, 'utf8').replace(/\r\n/g, '\n');
  assert.equal(digest(rubric), task.rubric_sha256);
  const prompt = fs.readFileSync(path.join(fixture.root, 'prompt.txt'));
  assert(prompt.toString().endsWith(task.input + '\n'));
  return { run, state, task, prompt, ...fixture };
}

const pairFixtures = selected.map(prepare);
assert(pairFixtures[0].prompt.equals(pairFixtures[1].prompt), 'Pair prompt mismatch');
if (replacement) assert.equal(digest(pairFixtures[0].prompt), failed.promptSha256, 'Replacement prompt differs');
if (mode === 'prepare') {
  console.log('Prepared', pairFixtures.map(fixture => idFor(fixture.run)).join(', '), digest(pairFixtures[0].prompt));
  process.exit(0);
}
assert(process.env.DA_EVAL_PROFILE, 'Set the isolated profile path');
const profile = path.resolve(process.env.DA_EVAL_PROFILE);
assert(fs.existsSync(path.join(profile, 'config.toml')));
const env = { ...process.env, CODEX_HOME: profile };
for (const key of ['OPENAI_API_KEY', 'CODEX_API_KEY']) delete env[key];
const cliVersion = execFileSync('codex.exe', ['--version'], { env, encoding: 'utf8' }).trim();
if (replacement) assert.equal(cliVersion, failed.cliVersion, 'CLI version changed since the failed turn');
if (workflowTrial) assert.equal(cliVersion, matrix.cli_version, 'CLI differs from the frozen workflow trial');
const service = spawn('codex.exe', ['app-server', '--stdio'], {
  cwd: pairFixtures[0].workspace, env, windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'],
});
const pending = new Map();
let sequence = 0;
createInterface({ input: service.stdout }).on('line', line => {
  let message;
  try { message = JSON.parse(line); } catch { return; }
  pending.get(message.id)?.(message);
});
function rpc(method, params) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timeout = setTimeout(() => reject(new Error(`${method} timed out`)), 110_000);
    pending.set(id, message => {
      clearTimeout(timeout);
      pending.delete(id);
      if (message.error) reject(new Error(`${method}: ${message.error.message}`));
      else resolve(message.result);
    });
    service.stdin.write(JSON.stringify({ id, method, params }) + '\n');
  });
}

async function verifyQuota() {
  const account = await rpc('account/read', { refreshToken: false });
  assert.equal(account.account?.type, 'chatgpt', 'Isolated profile needs ChatGPT sign-in');
  const limits = await rpc('account/rateLimits/read', {});
  const snapshot = limits.rateLimits;
  assert(limits.ordinaryUsageAllowed === true && snapshot.primary && snapshot.secondary
    && Number.isFinite(snapshot.primary.usedPercent) && Number.isFinite(snapshot.secondary.usedPercent)
    && snapshot.primary.usedPercent < 100 && snapshot.secondary.usedPercent < 100
    && snapshot.credits?.hasCredits === false && !snapshot.spendControlReached && !snapshot.rateLimitReachedType,
  'Included usage could not be confirmed with zero credits');
}

async function probe(fixture) {
  const cwd = fixture.workspace;
  const session = await rpc('thread/start', { cwd, ephemeral: true, approvalPolicy: 'never' });
  assert.equal(session.model, 'gpt-6.2-sol');
  assert.equal(session.reasoningEffort, 'medium');
  assert.equal(session.activePermissionProfile?.id, 'eval');
  const servers = await rpc('mcpServerStatus/list', { threadId: session.thread.id });
  const skills = await rpc('skills/list', { cwds: [cwd], forceReload: true });
  assert(!servers.data.length && !servers.nextCursor, 'Unexpected MCP servers');
  assert(skills.data.every(group => !group.errors.length && group.skills.every(skill => skill.enabled === false)),
    'Unexpected enabled Skills or discovery errors');
  const quote = value => "'" + value.replaceAll("'", "''") + "'";
  const blocked = [
    path.resolve(fixture.task.rubric_path), path.resolve(matrixPath),
    path.resolve('evals/results/seven-skills-initial-summary.md'),
    path.join(profile, 'config.toml'), path.join(fixture.root, 'run-manifest.json'),
    path.join(profile, 'skills/.system/openai-docs/SKILL.md'),
    ...pairFixtures.filter(other => other !== fixture).map(other => path.join(other.workspace, 'AGENTS.md')),
  ];
  if (workflowTrial) {
    blocked.push(path.resolve('evals/results/cross-skill-0.1.2-summary.md'),
      path.resolve('evals/results/cross-skill-runs/s3-TR-LCD-04-012-r2.md'));
  }
  if (suite === 'lcd-0.1.4') {
    blocked.push(path.resolve('evals/results/lcd-dcr-0.1.3-blind-scores.json'),
      path.resolve('evals/results/lcd-dcr-0.1.3-blind-review.md'),
      path.resolve('evals/results/lcd-dcr-0.1.3-runs/s1-EV-LCD-02-013-r1.md'));
  }
  if (fixture.task.catalog) blocked.push(path.resolve(fixture.task.catalog));
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (entry.isDirectory() && /^s[123]-/.test(entry.name)) {
      blocked.push(path.join(root, entry.name, 'answer.md'));
    }
  }
  const checks = fixture.manifest.files.map(file =>
    `if(!(Get-FileHash -LiteralPath ${quote(path.join(cwd, file.path))} -ErrorAction Stop)){exit 61}`)
    .concat(blocked.map(file =>
      `try{$h=[IO.File]::OpenRead(${quote(file)});$h.Dispose();exit 62}catch [System.UnauthorizedAccessException]{}catch [System.IO.IOException]{}`),
    "try{$c=New-Object Net.Sockets.TcpClient;$a=$c.ConnectAsync('1.1.1.1',443);if($a.Wait(2000) -and $c.Connected){exit 63}}catch{}");
  // Keep the encoded argument short as the list of prior answers grows across the matrix.
  const batchSize = 24;
  for (let start = 0; start < checks.length; start += batchSize) {
    const script = [...checks.slice(start, start + batchSize), "'CHECKS_OK'"].join('\n');
    const response = await rpc('command/exec', { cwd, permissionProfile: 'eval', timeoutMs: 90_000,
      command: ['powershell.exe', '-NoProfile', '-EncodedCommand', Buffer.from(script, 'utf16le').toString('base64')] });
    assert(response.exitCode === 0 && response.stdout.trim() === 'CHECKS_OK',
      `Sandbox probe batch ${start / batchSize + 1} failed, exit ${response.exitCode}: ${response.stderr?.slice(0, 500) ?? ''}`);
  }
  console.log(idFor(fixture.run), 'verified', fixture.manifest.files.length, 'files and isolation', digest(fixture.prompt));
}

function execute(fixture) {
  const at = name => path.join(fixture.state, name);
  const answer = at('answer.md');
  const events = at('events.jsonl');
  fs.writeFileSync(at('started.txt'), new Date().toISOString(), { flag: 'wx' });
  const output = fs.openSync(events, 'wx');
  const errors = fs.openSync(at('stderr.txt'), 'wx');
  const start = new Date();
  let result;
  try {
    result = spawnSync('codex.exe', ['exec', '--ephemeral', '--json', '-o', answer, '-'], {
      cwd: fixture.workspace, env, input: fixture.prompt, stdio: ['pipe', output, errors],
      windowsHide: true, timeout: 900_000,
    });
  } finally {
    fs.closeSync(output);
    fs.closeSync(errors);
  }
  const end = new Date();
  const trace = fs.readFileSync(events, 'utf8').trim().split(/\r?\n/).filter(Boolean).map(JSON.parse);
  const commands = trace.filter(event => event.type === 'item.completed' && event.item?.type === 'command_execution');
  const expectedVersion = `0.1.${fixture.run.version.at(-1)}`;
  const draftRead = commands.some(event => event.item.command?.includes('SKILL.md')
    && event.item.aggregated_output?.includes(`version: "${expectedVersion}"`));
  const record = {
    id: idFor(fixture.run), start: start.toISOString(), end: end.toISOString(), seconds: (end - start) / 1000,
    cliVersion, model: 'gpt-6.2-sol', reasoningEffort: 'medium',
    exit: result.status, usage: trace.find(event => event.type === 'turn.completed')?.usage ?? null,
    allocatedFiles: fixture.manifest.files.length, commands: commands.length,
    commandErrors: commands.filter(event => event.item.exit_code !== 0).length,
    draftRead, promptSha256: digest(fixture.prompt), answerSha256: fs.existsSync(answer) ? digest(fs.readFileSync(answer)) : null,
  };
  fs.writeFileSync(at('record.json'), JSON.stringify(record, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify(record));
  assert(record.exit === 0 && record.draftRead && record.usage && record.answerSha256,
    'Run held. Preserve the evidence and review before continuing this pair.');
}

try {
  await rpc('initialize', { clientInfo: { name: 'design_academy_eval', version: '1.0' }, capabilities: { experimentalApi: true } });
  service.stdin.write('{"method":"initialized"}\n');
  await verifyQuota();
  for (const fixture of pairFixtures) await probe(fixture);
  if (mode !== 'check') {
    const turns = mode === 'replacement-baseline' ? pairFixtures.slice(0, 1) : pairFixtures;
    for (const fixture of turns) {
      if (fs.existsSync(path.join(fixture.state, 'started.txt'))) {
        const record = JSON.parse(fs.readFileSync(path.join(fixture.state, 'record.json'), 'utf8'));
        assert(record.exit === 0 && record.draftRead && record.usage && record.answerSha256, 'Prior turn is held');
        continue;
      }
      assert(mode !== 'replacement-candidate' || fixture === pairFixtures[1],
        'Review the completed replacement baseline before invoking the candidate');
      await verifyQuota();
      execute(fixture);
    }
  }
} finally {
  service.stdin.end();
  service.kill();
}
