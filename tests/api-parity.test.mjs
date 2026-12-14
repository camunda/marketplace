import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

test('blueprint feed supplies a download icon and leaves the label to the client', () => {
  const { items } = readJson(join(root, 'dist/api/v1/blueprints-full.json'));
  const withCta = items.filter((item) => item.cta !== null);

  assert.ok(withCta.length > 0);
  for (const { cta } of withCta) {
    assert.deepEqual(cta, { iconRef: 'CloudDownload' });
  }
  assert.ok(items.some((item) => item.cta === null));
});

test('blueprint feed exposes API facet values without changing public entries', () => {
  const apiDir = join(root, 'dist/api/v1');
  const full = readJson(join(apiDir, 'blueprints-full.json')).items;
  const publicItems = readJson(join(apiDir, 'blueprints.json')).items;
  const byId = (id) => {
    const item = full.find((entry) => entry.id === id);
    assert.ok(item, `missing blueprint ${id}`);
    return item;
  };

  assert.ok(byId('449343').facets.categories.includes('solutions'));
  assert.ok(byId('719979').facets.categories.includes('solutions'));
  // Accepted deviation from the live API: 519046 is tagged Solution
  // Accelerators under "Partner Solutions" instead of "Blueprints", so the
  // Java service does not match it against the "solutions" filter. It is a
  // solution accelerator and a blueprint, so the display category wins.
  assert.ok(byId('519046').facets.categories.includes('solutions'));
  assert.ok(byId('450289').facets.industries.includes('supply chain and logistics'));
  assert.ok(byId('587865').facets.industries.includes('any'));
  assert.ok(!byId('449343').facets.industries.includes('any'));
  // Industry rule: an empty industries list means "any industry" and matches
  // the "Any" filter.
  // Accepted deviation from the live API: the Java service only matches the
  // explicit AppDirect "Any" tag, so these cases differ there.
  // 682919 ("AI Agent Chat with MCP Tools") has no Industry tags at all.
  assert.ok(byId('682919').facets.industries.includes('any'));
  // 519046 is tagged "Any" plus every industry in AppDirect (redundant).
  assert.ok(byId('519046').facets.industries.includes('any'));
  assert.equal(byId('519046').facets.hasSourceFiles, false);
  assert.deepEqual(
    full.filter((item) => item.facets.hasSourceFiles).map(({ facets, ...item }) => item),
    publicItems,
  );
});

test('blueprint feed leaves the migration path use cases to the website', () => {
  const { items } = readJson(join(root, 'dist/api/v1/blueprints-full.json'));
  assert.ok(items.length > 0);
  for (const { facets } of items) {
    for (const value of facets.useCases) {
      assert.ok(!value.startsWith('Migrating '), `unexpected use case ${value}`);
    }
  }
});
