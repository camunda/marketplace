import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from 'yaml';

const ROOT = resolve('.');
const LISTINGS = join(ROOT, 'src/content/listings');

function frontmatter(file) {
  const match = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n/);
  return parse(match[1]);
}

const hasDownloads = (fm) =>
  (fm.templates ?? []).length > 0 ||
  Boolean(fm.saasTemplate) ||
  Boolean(fm.smTemplate) ||
  (fm.resources ?? []).length > 0;

test('the listing directories are the three types', () => {
  assert.deepEqual(readdirSync(LISTINGS).sort(), ['blueprints', 'connectors', 'solution-accelerators']);
});

test('a blueprint has downloadable content, a solution accelerator is listing only without it', () => {
  const problems = [];
  for (const dir of ['blueprints', 'solution-accelerators']) {
    for (const slug of readdirSync(join(LISTINGS, dir))) {
      const fm = frontmatter(join(LISTINGS, dir, slug, 'listing.md'));
      if (dir === 'blueprints' && !hasDownloads(fm)) problems.push(`${slug}: blueprint without downloadable content`);
      if (dir === 'blueprints' && fm.availability === 'listing-only') problems.push(`${slug}: blueprint is listing only`);
      if (dir === 'solution-accelerators' && hasDownloads(fm)) problems.push(`${slug}: solution accelerator with downloadable content`);
      if (dir === 'solution-accelerators' && fm.availability !== 'listing-only') problems.push(`${slug}: solution accelerator is not listing only`);
      if (fm.type) problems.push(`${slug}: type array is set, the directory is the type`);
    }
  }
  assert.deepEqual(problems, []);
});

function submit(typeLabel, extra = '') {
  const work = mkdtempSync(join(tmpdir(), 'listing-types-'));
  const issueBody = join(work, 'issue.md');
  writeFileSync(
    issueBody,
    `### Listing type\n${typeLabel}\n\n### Short description\nTest\n\n### Detail page content\nDescription\n\n${extra}`,
  );
  const result = spawnSync('node', [join(ROOT, 'scripts/submit-listing.mjs'), issueBody], {
    cwd: work,
    encoding: 'utf8',
    env: { ...process.env, ISSUE_TITLE: 'Type Rule Test' },
  });
  return { work, result };
}

test('the submission script rejects a blueprint without downloadable content', () => {
  const { work, result } = submit('Blueprint');
  try {
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /a blueprint needs downloadable content/);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});

test('the submission script rejects a listing-only blueprint', () => {
  const { work, result } = submit(
    'Blueprint',
    '### Resources\nProcess | https://example.com/a.bpmn\n\n### Availability\nListing only\n',
  );
  try {
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /cannot be listing only/);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});

test('the submission script rejects a solution accelerator with downloadable content', () => {
  const { work, result } = submit(
    'Solution accelerator',
    '### Self-Managed template URL\nhttps://github.com/acme/template\n',
  );
  try {
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /a solution accelerator is listing only/);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});

test('the submission script makes a solution accelerator listing only', () => {
  const { work, result } = submit('Solution accelerator');
  try {
    assert.equal(result.status, 0, result.stderr);
    const listing = readFileSync(
      join(work, 'src/content/listings/solution-accelerators/type-rule-test/listing.md'),
      'utf8',
    );
    assert.match(listing, /availability: "listing-only"/);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});
