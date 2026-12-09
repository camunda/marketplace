import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const script = resolve('scripts/submit-listing.mjs');

function submit(body) {
  const cwd = mkdtempSync(join(tmpdir(), 'marketplace-submission-'));
  const bodyFile = join(cwd, 'issue-body.md');
  writeFileSync(bodyFile, body);
  const result = spawnSync('node', [script, bodyFile], { cwd, encoding: 'utf8' });
  return { cwd, result };
}

const acceleratorBody = `## Your information

### Company / Contributor

ACME Technologies

### I am a

Camunda Partner

### Link to your website

https://example.com

## Your solution accelerator

### Listing name

ACME Claims Accelerator

### Listing type

Solution Accelerator

### Short description

Automate insurance claims handling

### SEO description

Automate claims intake, assessment, and payout.

### Detail page content

Handle claims **faster**.

- Intake
- Payout

### Video URL

https://www.youtube.com/watch?v=abc123

## Links

### Documentation

https://example.com/docs

## Classification

### Industries

Insurance
`;

test('a solution accelerator is stored as a listing-only solution without downloadable content', () => {
  const { cwd, result } = submit(acceleratorBody);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /^dir=solutions\/acme-claims-accelerator$/m);

  const dir = join(cwd, 'src/content/listings/solutions/acme-claims-accelerator');
  assert.deepEqual(readdirSync(dir), ['listing.md']);
  const listing = readFileSync(join(dir, 'listing.md'), 'utf8');
  assert.match(listing, /availability: "listing-only"/);
  assert.match(listing, /Solution Accelerators/);
  assert.match(listing, /video: "https:\/\/www\.youtube\.com\/watch\?v=abc123"/);
  assert.match(listing, /docs: "https:\/\/example\.com\/docs"/);
  assert.doesNotMatch(listing, /templates:/);
  assert.doesNotMatch(listing, /smTemplate:/);
});

test('a solution accelerator ignores resources even if they are present in the body', () => {
  const { cwd, result } = submit(
    `${acceleratorBody}\n### Resources\n\nProcess | https://example.com/process.bpmn\n`,
  );
  assert.equal(result.status, 0, result.stderr);
  const listing = readFileSync(
    join(cwd, 'src/content/listings/solutions/acme-claims-accelerator/listing.md'),
    'utf8',
  );
  assert.doesNotMatch(listing, /process\.bpmn/);
});

test('the connector and blueprint form no longer offers the solution type', () => {
  const form = readFileSync('.github/ISSUE_TEMPLATE/new-listing.yml', 'utf8');
  const options = form.split('id: listing-type')[1].split('validations:')[0];
  assert.doesNotMatch(options, /- Solution\b/);
});
