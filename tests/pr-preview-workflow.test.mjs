import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('preview deployment requires the deploy label and runs when it is added', () => {
  const workflow = readFileSync('.github/workflows/pr-preview.yml', 'utf8');

  assert.match(workflow, /types: \[opened, synchronize, reopened, labeled\]/);
  assert.match(
    workflow,
    /if: contains\(github\.event\.pull_request\.labels\.\*\.name, 'deploy'\) && \(github\.event\.action != 'labeled' \|\| github\.event\.label\.name == 'deploy'\)/,
  );
  assert.match(workflow, /uses: rossjrw\/pr-preview-action@v1\n\s+with:\n\s+source-dir: dist\n\s+action: deploy/);
});

test('skipped preview jobs do not cancel active deployments', () => {
  const workflow = readFileSync('.github/workflows/pr-preview.yml', 'utf8');

  assert.doesNotMatch(workflow, /^concurrency:/m);
  assert.match(
    workflow,
    /^  preview:\n(?:    .*\n)*    concurrency:\n      group: pr-preview-\$\{\{ github\.event\.pull_request\.number \}\}\n      cancel-in-progress: true$/m,
  );
});
