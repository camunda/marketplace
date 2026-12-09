import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('submission PR closes the issue that opened it', () => {
  const workflow = readFileSync('.github/workflows/listing-submission.yml', 'utf8');
  // Only this step: the workflow has more steps after it.
  const step = workflow.split('      - name: Create pull request\n')[1]?.split('\n      - name:')[0];
  assert.ok(step);
  const script = step.split('        run: |\n')[1]
    .split('\n').map((line) => line.replace(/^          /, '')).join('\n');

  const result = spawnSync('bash', ['-e', '-c', `
    git() { :; }
    gh() {
      if [ "$1 $2" = "pr create" ]; then
        while [ "$#" -gt 0 ]; do
          if [ "$1" = "--body" ]; then
            printf '%s\\n' "$2" >&2
            break
          fi
          shift
        done
        printf '%s\\n' 'https://github.com/camunda/marketplace/pull/456'
      fi
    }
    ${script}
  `], {
    encoding: 'utf8',
    env: {
      ...process.env,
      ISSUE_NUMBER: '123',
      ISSUE_URL: 'https://github.com/camunda/marketplace/issues/123',
      SUBMITTER: 'contributor',
      DIR: 'connectors/example',
    },
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /^Closes #123$/m);
  assert.match(result.stderr, /Submitted by @contributor in https:\/\/github\.com\/camunda\/marketplace\/issues\/123\./);
  assert.match(result.stderr, /## Review checklist/);
});
