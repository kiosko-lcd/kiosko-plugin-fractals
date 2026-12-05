/**
 * One version everywhere: package.json, the plugin and its manifest. Kiosko's
 * store reads the plugin's own and its update check reads package.json's: when
 * they differ, an update already installed still shows as pending.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import plugin from './index.ts';

const json = (p: string) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));

test('one version: package.json, the plugin and its manifest', () => {
  assert.equal(plugin.version, json('../package.json').version);
  assert.equal(json('../kiosko-manifest.json').version, plugin.version);
});
