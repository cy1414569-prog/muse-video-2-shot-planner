function clock(ms) {
  return new Date(ms).toISOString().slice(11, 23).replace('.', ',');
}

export function plan(shots, format = 'md') {
  if (!Array.isArray(shots) || !shots.length) throw Error('Expected a non-empty array of shots');
  if (!['md', 'srt'].includes(format)) throw Error('Choose md or srt');
  let start = 0;
  let cue = 0;
  const blocks = [];
  for (const [i, shot] of shots.entries()) {
    const { seconds, action, camera = '', sound = '', caption = '' } = shot ?? {};
    const duration = Math.round(seconds * 1000);
    if (!Number.isFinite(seconds) || duration < 1 || start + duration >= 86400000 ||
        ![action, camera, sound, caption].every(v => typeof v === 'string') || !action.trim()) {
      throw Error('Shot ' + (i + 1) + ': check duration, action and text fields');
    }
    const end = start + duration;
    const range = clock(start) + ' --> ' + clock(end);
    const line = caption.trim().replace(/\s+/g, ' ');
    if (format === 'md') {
      const prompt = [action.trim(), camera && 'Camera: ' + camera, sound && 'Sound: ' + sound];
      blocks.push(['## Shot ' + (i + 1) + ' | ' + range, '', ...prompt.filter(Boolean)].join('\n'));
    } else if (line) {
      blocks.push([++cue, range, line].join('\n'));
    }
    start = end;
  }
  return blocks.join('\n\n');
}

if (typeof process !== 'undefined' && process.argv?.[1] &&
    import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  const { readFileSync } = await import('node:fs');
  try {
    const [, , file, format] = process.argv;
    if (!file) throw Error('Usage: node planner.mjs shots.json [md|srt]');
    console.log(plan(JSON.parse(readFileSync(file, 'utf8')), format));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
