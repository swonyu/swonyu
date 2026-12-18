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

async function separator({documentPage: before}, {documentPage: after}) {
  const note = 'open,waiting,'.repeat(340) + '\nnext shift';
  const bytes = Buffer.from('id;comment\n18;"' + note + '"\n19;ok');
  const old = await preview(before, 'csv', bytes);
  assert.deepEqual(old[0], ['id;comment']);
  const fixed = await preview(after, 'csv', bytes);
  assert.deepEqual(fixed, [['id', 'comment'], ['18', note], ['19', 'ok']]);
  console.log('#2492   Old header in one cell. Fixed header in two cells, complete note and next row intact.');
}

async function encoding({documentPage: before}, {documentPage: after}) {
  const expected = [['City', 'Value'], ['الرياض', '£1,200']];
  for (const kind of ['csv', 'tsv']) {
    const sep = kind === 'csv' ? ';' : '\t';
    const text = '\uFEFFCity' + sep + 'Value\r\nالرياض' + sep + '"£1,200"\r\n';
    for (const order of ['LE', 'BE']) {
      const bytes = Buffer.from(text, 'utf16le');
      if (order === 'BE') bytes.swap16();
      const old = await preview(before, kind, bytes);
      assert(old[0][0].includes('\u0000'), 'Expected a NUL in the old header');
      assert.deepEqual(await preview(after, kind, bytes), expected);
      console.log('#3048  ', kind, 'UTF-16' + order, 'Old header contains NUL. Fixed Arabic city and amount match.');
    }
  }
}

async function limitNotes(render, kind, records) {
  const html = await render(kind, 'limit.' + kind, Buffer.from(records), '');
  const table = html.match(/<tbody>(.*?)<\/tbody>/s);
  assert(table, 'No spreadsheet body in ' + kind + ' preview');
  const rows = [...table[1].matchAll(/<tr><th>(\d+)<\/th>(.*?)<\/tr>/gs)];
  assert.equal(rows.length, 3000, 'Expected exactly 3,000 visible rows');
  for (const [index, [, number, cells]] of rows.entries()) {
    assert.equal(Number(number), index + 1);
    assert(cells.startsWith('<td>item</td><td>ok</td>'), 'Expected two populated cells on row ' + number);
  }
  return Array.from(html.matchAll(/<div class="note">(.*?)<\/div>/gs), match => match[1]);
}

async function quotedEmpty(before, after) {
  const warning = ['Showing the first 3000 rows and 2 columns of 3001 × 2. Download the file for all of it.'];
  for (const [kind, sep] of [['csv', ','], ['tsv', '\t']]) {
    const record = 'item' + sep + 'ok\n';
    const first = [['item', 'ok']];
    const withEmpty = [...first, ['']];
    assert.deepEqual(before.parseDelimited(record + '""', sep), first);
    assert.deepEqual(after.parseDelimited(record + '""', sep), withEmpty);

    const atLimit = record.repeat(3000);
    for (const version of [before, after]) {
      assert.deepEqual(version.parseDelimited(record, sep), first);
      assert.deepEqual(version.parseDelimited(record + '""\n', sep), withEmpty);
      assert.deepEqual(await limitNotes(version.documentPage, kind, atLimit), []);
      assert.deepEqual(await limitNotes(version.documentPage, kind, atLimit + 'last'), warning);
    }
    assert.deepEqual(await limitNotes(before.documentPage, kind, atLimit + '""'), []);
    assert.deepEqual(await limitNotes(after.documentPage, kind, atLimit + '""'), warning);
    console.log('#4959  ', kind, 'Old parser drops the empty record and preview omits the warning. Both fixed.');
  }
}

const temp = await mkdtemp(join(tmpdir(), 'taskdesk-preview-'));
try {
  for (const [id, compare] of [['2492', separator], ['3048', encoding], ['4959', quotedEmpty]]) {
    const pair = pins[id];
    assert.equal(pair.length, 2);
    const modules = [];
    for (const pin of pair) modules.push(await stage(temp, pin));
    const [before, after] = await Promise.all(modules.map(url => import(url)));
    console.log('Parent', pair[0].commit, '→ merge', pair[1].commit);
    await control(before.documentPage);
    await control(after.documentPage);
    await compare(before, after);
  }
  console.log('Reproduced all three upstream bugs on their parents and verified each fix. UTF-8 controls passed on all six revisions.');
} finally {
  await rm(temp, {recursive: true, force: true});
}
