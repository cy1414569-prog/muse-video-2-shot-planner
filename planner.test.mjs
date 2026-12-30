import test from 'node:test';
import assert from 'node:assert/strict';
import { plan } from './planner.mjs';
import stories from './stories.mjs';

test('all ten templates produce prompts and timed subtitles', () => {
  assert.equal(new Set(stories.map(s => s.title)).size, 10);
  for (const { shots } of stories) {
    assert.equal(plan(shots).match(/^## Shot /gm).length, shots.length);
    assert.match(plan(shots, 'srt'), /^1\n00:00:00,000 --> /);
  }
});

test('silent shots leave real gaps without skipping cue numbers', () => {
  const shot = { seconds: 1.25, action: 'Pan', caption: 'Go' };
  assert.equal(plan([shot, { seconds: 59, action: 'Hold' }, shot], 'srt'),
    '1\n00:00:00,000 --> 00:00:01,250\nGo\n\n2\n00:01:00,250 --> 00:01:01,500\nGo');
});
test('prompt and captions stay separate', () => {
  const md = plan([{ seconds: 3, action: 'Turn', sound: 'Wind', caption: 'Hi' }]);
  assert.match(md, /Sound: Wind/);
  assert.doesNotMatch(md, /Hi/);
});
test('reject malformed plans', () => {
  for (const bad of [[], null, [{}], [{ seconds: -1, action: 'Hold' }], [{ seconds: 2, action: ' ' }]]) {
    assert.throws(() => plan(bad));
  }
});
