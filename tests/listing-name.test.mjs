import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from 'yaml';

const ROOT = resolve('.');
const BODY =
  '### Listing type\nSolution\n\n### Short description\nTest\n\n### Detail page content\nDescription\n';

function submit(env) {
  const work = mkdtempSync(join(tmpdir(), 'listing-name-'));
  const issueBody = join(work, 'issue.md');
  writeFileSync(issueBody, BODY);
  const result = spawnSync('node', [join(ROOT, 'scripts/submit-listing.mjs'), issueBody], {
    cwd: work,
    encoding: 'utf8',
    env: { ...process.env, ISSUE_TITLE: undefined, ...env },
  });
  return { work, result };
}

test('the issue title is the listing name', () => {
  const { work, result } = submit({ ISSUE_TITLE: '  ACME   Claims Accelerator ' });
  try {
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /^dir=solutions\/acme-claims-accelerator$/m);
    const listing = readFileSync(
      join(work, 'src/content/listings/solutions/acme-claims-accelerator/listing.md'),
      'utf8',
    );
    assert.match(listing, /^name: "ACME Claims Accelerator"$/m);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});

test('a submission without a title is rejected', () => {
  const { work, result } = submit({ ISSUE_TITLE: '   ' });
  try {
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /missing listing name/);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});

test('the workflow passes the issue title to the script', () => {
  const workflow = readFileSync('.github/workflows/listing-submission.yml', 'utf8');
  const step = workflow.split('      - name: Create listing from issue\n')[1].split('      - name:')[0];
  assert.match(step, /ISSUE_TITLE: \$\{\{ github\.event\.issue\.title \}\}/);
});

test('the form has no separate name field and no preset title', () => {
  const form = parse(readFileSync('.github/ISSUE_TEMPLATE/new-listing.yml', 'utf8'));
  assert.equal(form.title, undefined);
  assert.ok(!form.body.some((item) => item.attributes?.label === 'Listing name'));
});

test('every optional field says it is optional, and no required field does', () => {
  const form = parse(readFileSync('.github/ISSUE_TEMPLATE/new-listing.yml', 'utf8'));
  for (const item of form.body.filter((i) => i.type !== 'markdown')) {
    const required = item.validations?.required === true;
    const optional = /^Optional/.test((item.attributes.description ?? '').trim());
    assert.equal(optional, !required, `${item.id}: ${required ? 'required' : 'optional'}`);
  }
});

test('the workflow tells the contributor when a submission fails', () => {
  const workflow = readFileSync('.github/workflows/listing-submission.yml', 'utf8');
  const step = workflow.split('      - name: Comment when the submission could not be processed\n')[1];
  assert.ok(step, 'missing failure comment step');
  assert.match(step, /if: failure\(\)/);
  assert.match(step, /gh issue comment "\$ISSUE_NUMBER"/);
});

test('the review checklist covers the listing name and the accelerator category', () => {
  const workflow = readFileSync('.github/workflows/listing-submission.yml', 'utf8');
  assert.match(workflow, /The listing name is the name of the listing/);
  assert.match(workflow, /category Solution Accelerators/);
});

test('tests run in CI', () => {
  const workflow = readFileSync('.github/workflows/tests.yml', 'utf8');
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /run: npm test/);
  assert.match(JSON.parse(readFileSync('package.json', 'utf8')).scripts.test, /node --test/);
});

test('headings, links, and images are removed from the detail page content', () => {
  const work = mkdtempSync(join(tmpdir(), 'listing-headings-'));
  const issueBody = join(work, 'issue.md');
  writeFileSync(
    issueBody,
    '### Listing type\nSolution\n\n### Short description\nTest\n\n### Detail page content\n' +
      'Intro with [a link](https://example.com).\n\n## Features\n\n### Claims intake\n\n- Fast\n\n' +
      '![shot](https://example.com/a.png)\n\n### Support\nname\n',
  );
  const result = spawnSync('node', [join(ROOT, 'scripts/submit-listing.mjs'), issueBody], {
    cwd: work,
    encoding: 'utf8',
    env: { ...process.env, ISSUE_TITLE: 'Heading Test' },
  });
  try {
    assert.equal(result.status, 0, result.stderr);
    const listing = readFileSync(
      join(work, 'src/content/listings/solutions/heading-test/listing.md'),
      'utf8',
    );
    assert.doesNotMatch(listing, /^#{1,6}\s/m);
    assert.match(listing, /^Features$/m);
    assert.match(listing, /^Claims intake$/m);
    assert.match(listing, /Intro with a link\./);
    assert.doesNotMatch(listing, /example\.com/);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});

test('the form and the contribute page type listing-only accelerators as Solution', () => {
  const form = readFileSync(join(ROOT, '.github/ISSUE_TEMPLATE/new-listing.yml'), 'utf8');
  const page = readFileSync(join(ROOT, 'src/pages/contribute.astro'), 'utf8');
  assert.match(form, /Without\s+downloadable content, choose the type Solution/);
  assert.match(page, /choose the type "Solution"/);
});
