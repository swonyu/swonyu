// Run with Node.js 24 or newer. No package installation or GitHub token.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';

const pins = JSON.parse(await readFile(new URL('./taskdesk.json', import.meta.url), 'utf8'));
const upstream = 'https://raw.githubusercontent.com/taskdeskdev/taskdesk';
const local = process.argv[2];
assert(process.argv.length <= 3, 'Pass at most one path to a complete Taskdesk clone.');
const files = new Set(['docview.ts', 'officezip.ts', 'pptxchart.ts']);

async function download(url) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, {redirect: 'error', signal: AbortSignal.timeout(15_000)});
      if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + url);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      if (attempt === 2) throw error;
      await delay(500 * (attempt + 1));
    }
  }
}

// Load only the pinned modules in a fresh directory. A mismatch stops the run before import.
async function stage(root, {commit, ...checksums}) {
  assert.match(commit, /^[0-9a-f]{40}$/);
  const dir = join(root, commit);
  await mkdir(dir);
  await writeFile(join(dir, 'package.json'), '{"type":"module"}');
  for (const [name, digest] of Object.entries(checksums)) {
    assert(files.has(name));
    const source = 'server/' + name;
    const bytes = local
      ? execFileSync('git', ['--no-lazy-fetch', '-C', local, 'cat-file', 'blob', commit + ':' + source])
      : await download(upstream + '/' + commit + '/' + source);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, 'Source mismatch for ' + name);
    await writeFile(join(dir, name), bytes, {flag: 'wx'});
  }
  return pathToFileURL(join(dir, 'docview.ts')).href;
}

// These fixtures contain no markup or empty records. Keep internal blank cells and
// remove only the padding rows and columns added by the spreadsheet viewer.
async function preview(render, kind, bytes) {
  const html = await render(kind, 'example.' + kind, Buffer.from(bytes), '');
  const rows = [];
  for (const [, row] of html.matchAll(/<tr\b[^>]*>(.*?)<\/tr>/gs)) {
    const cells = Array.from(row.matchAll(/<td\b[^>]*>(.*?)<\/td>/gs), match => match[1]);
    while (cells.at(-1) === '') cells.pop();
    if (cells.length) rows.push(cells);
  }
  assert(rows.length > 0, 'No populated cells in preview');
  return rows;
}

async function control(render) {
  const bytes = Buffer.from('City,Count\r\nRiyadh,11\r\n');
  assert.deepEqual(await preview(render, 'csv', bytes), [['City', 'Count'], ['Riyadh', '11']]);
}

async function separator(before, after) {
  const note = 'open,waiting,'.repeat(340) + '\nnext shift';
  const bytes = Buffer.from('id;comment\n18;"' + note + '"\n19;ok');
  const old = await preview(before, 'csv', bytes);
  assert.deepEqual(old[0], ['id;comment']);
  const fixed = await preview(after, 'csv', bytes);
  assert.deepEqual(fixed, [['id', 'comment'], ['18', note], ['19', 'ok']]);
  console.log('#2492   Old header in one cell. Fixed header in two cells, complete note and next row intact.');
}

async function encoding(before, after) {
  const expected = [['City', 'Value'], ['الرياض', '£1,200']];
  for (const kind of ['csv', 'tsv']) {
    const sep = kind === 'csv' ? ';' : '\t';
    const text = '\uFEFFCity' + sep + 'Value\r\nالرياض' + sep + '"£1,200"\r\n';
    for (const order of ['LE', 'BE']) {
      const bytes = Buffer.from(text, 'utf16le');
      if (order === 'BE') bytes.swap16();
      const old = await preview(before, kind, bytes);
      assert.match(old[0][0], /\u0000/);
      assert.deepEqual(await preview(after, kind, bytes), expected);
      console.log('#3048  ', kind, 'UTF-16' + order, 'Old header contains NUL. Fixed Arabic city and amount match.');
    }
  }
}

const temp = await mkdtemp(join(tmpdir(), 'taskdesk-preview-'));
try {
  for (const [id, compare] of [['2492', separator], ['3048', encoding]]) {
    const pair = pins[id];
    assert.equal(pair.length, 2);
    const modules = [];
    for (const pin of pair) modules.push(await stage(temp, pin));
    const [{documentPage: before}, {documentPage: after}] = await Promise.all(modules.map(url => import(url)));
    console.log('Parent', pair[0].commit, '→ merge', pair[1].commit);
    await control(before);
    await control(after);
    await compare(before, after);
  }
  console.log('Reproduced five failures before the fixes. All five passed after. All four UTF-8 controls passed.');
} finally {
  await rm(temp, {recursive: true, force: true});
}
