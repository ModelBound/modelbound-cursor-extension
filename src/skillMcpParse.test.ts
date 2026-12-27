import assert from 'node:assert/strict';
import test from 'node:test';
import { isModelBoundErrorContent, isPlanRefusal, parseSkillMcpPayload, throwIfToolRefused } from './skillMcpParse.js';

test('parseSkillMcpPayload handles body_md objects', () => {
  const id = 'a1b2c3d4-e5f6-4789-a012-3456789abcde';
  const parsed = parseSkillMcpPayload(
    {
      skill_id: id,
      slug: 'demo',
      source_path: '.modelbound/demo.md',
      body_md: '# Title\n\nMarker: v2',
    },
    id,
  );
  assert.ok(parsed);
  assert.match(parsed!.content, /Marker: v2/);
  assert.equal(parsed!.slug, 'demo');
});

test('parseSkillMcpPayload rejects error content', () => {
  assert.equal(parseSkillMcpPayload('Skill not found', 'id'), null);
  assert.equal(isModelBoundErrorContent('Error: nope'), true);
});

test('parseSkillMcpPayload handles markdown strings', () => {
  const parsed = parseSkillMcpPayload('# Hello', 'skill-1');
  assert.equal(parsed?.content, '# Hello');
});

test('a refused request is an error, never skill text', () => {
  const text = 'This uses the ModelBound platform, which needs a plan. See https://modelbound.co/platform';
  assert.throws(() => throwIfToolRefused({ isError: true, content: [{ text }] }), { message: text });
  assert.throws(() => throwIfToolRefused({ isError: true, content: [{ text: '[MCP_ERROR]' }], structuredContent: { error: 'plan_required', message: text } }), { message: text });
  assert.doesNotThrow(() => throwIfToolRefused({ content: [{ text: '# A skill' }] }));
  assert.doesNotThrow(() => throwIfToolRefused({ isError: true, structuredContent: { runs: [] , error: 'x' } }));
  assert.equal(isPlanRefusal(text), true);
  assert.equal(isPlanRefusal('Skill not found'), false);
});
