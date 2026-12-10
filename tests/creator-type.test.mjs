import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from 'yaml';

const ROOT = resolve('.');

test('every creator type option in the form is mapped by the submission script', () => {
  const form = parse(readFileSync(resolve(ROOT, '.github/ISSUE_TEMPLATE/new-listing.yml'), 'utf8'));
  const field = form.body.find((f) => f.id === 'creator-type');
  const script = readFileSync(resolve(ROOT, 'scripts/submit-listing.mjs'), 'utf8');
  const mapping = script.match(/const CREATOR_TYPES = \{([^}]*)\}/)[1];
  for (const option of field.attributes.options) {
    assert.ok(mapping.includes(`'${option}':`), `${option} is not mapped in CREATOR_TYPES`);
  }
});

test('the type camunda is not offered to every Camunda employee', () => {
  const form = readFileSync(resolve(ROOT, '.github/ISSUE_TEMPLATE/new-listing.yml'), 'utf8');
  assert.doesNotMatch(form, /Camunda Employee/);
  assert.match(form, /Camunda Connectors Team is only for official Camunda out-of-the-box connectors/);
});
