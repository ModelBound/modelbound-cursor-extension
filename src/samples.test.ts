import * as assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { staticScan } from './flightCheckRules';

// The same samples run in every ModelBound tool, so they can't disagree about a file.
type Sample = { name: string; content: string; blocking: string[]; warnings: string[] };
const samples: Sample[] = JSON.parse(readFileSync('test/samples.json', 'utf8'));

for (const s of samples) {
  test(`sample: ${s.name}`, () => {
    const { findings } = staticScan(s.content.replace('{{FAKE_KEY}}', 'sk-' + 'a'.repeat(24)));
    assert.deepEqual(findings.filter((f) => f.severity === 'blocking').map((f) => f.id), s.blocking);
    assert.deepEqual(findings.filter((f) => f.severity === 'warning').map((f) => f.id), s.warnings);
  });
}
