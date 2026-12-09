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
