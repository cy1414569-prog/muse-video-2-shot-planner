import { plan } from './planner.mjs';
import stories from './stories.mjs';

const el = id => document.getElementById(id);
const keys = ['seconds', 'action', 'camera', 'sound', 'caption'];
let shots, active, output, dirty;
let format = 'md';

function refresh() {
  el('notice').textContent = '';
  el('track').replaceChildren();
  let ms = 0;
  shots.forEach(({seconds}, i) => {
    const button = document.createElement('button');
    button.style.flex = Math.max(0, seconds) + ' 0 0';
    button.textContent = String(i + 1).padStart(2, '0') + ' / ' + seconds + 's';
    button.setAttribute('aria-pressed', active === i);
    button.onclick = () => select(i);
    el('track').append(button);
    ms += Math.round(seconds * 1000);
  });
  el('total').textContent = shots.length + ' shots / ' + ms / 1000 + 's';
  for (const id of ['md', 'srt']) el(id).setAttribute('aria-pressed', format === id);
  const preview = el('preview');
  preview.replaceChildren();
  try {
    output = plan(shots, format);
    el('save').disabled = false;
    if (!output) preview.textContent = 'No captions yet.';
    for (const line of output.split('\n')) {
      const part = document.createElement(line.includes(' --> ') ? 'b' : 'span');
      part.textContent = line + '\n';
      preview.append(part);
    }
  } catch (error) {
    output = '';
    el('save').disabled = true;
    preview.textContent = error.message;
  }
  el('copy').disabled = el('download').disabled = !output;
}
function select(i) {
  active = i;
  el('number').textContent = 'Shot ' + String(i + 1).padStart(2, '0');
  el('remove').disabled = shots.length === 1;
  for (const key of keys) el(key).value = shots[i][key] ?? '';
  refresh();
  const track = el('track');
  const button = track.children[i];
  track.scrollLeft = button.offsetLeft - track.offsetLeft;
}
function load({title, shots: next}) {
  plan(next);
  if (dirty && !confirm('Replace unsaved edits?')) return;
  shots = structuredClone(next);
  dirty = false;
  el('title').textContent = title;
  select(0);
}
function download(name, data) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], {type:'text/plain;charset=utf-8'}));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
for (const key of keys) el(key).oninput = e => {
  dirty = true;
  shots[active][key] = key === 'seconds' ? Number(e.target.value) : e.target.value;
  refresh();
};
for (const id of ['md', 'srt']) el(id).onclick = () => { format = id; refresh(); };
stories.forEach(({title}, i) => el('stories').add(new Option(title, i)));
el('stories').onchange = e => {
  if (e.target.value !== '') load(stories[e.target.value]);
  e.target.value = '';
};
el('add').onclick = () => {
  dirty = true;
  shots.splice(active + 1, 0, { seconds: 3, action: '' });
  select(active + 1);
  el('action').focus();
};
el('remove').onclick = () => {
  if (!confirm('Delete this shot?')) return;
  dirty = true;
  shots.splice(active, 1);
  select(Math.min(active, shots.length - 1));
};
el('load').onclick = () => el('file').click();
el('file').onchange = async e => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    if (file.size > 1000000) throw Error('Choose a JSON file under 1 MB.');
    load({title: file.name, shots: JSON.parse(await file.text())});
  } catch (error) { alert(error.message); }
  e.target.value = '';
};
el('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(output);
    el('notice').textContent = 'Copied';
  } catch { el('notice').textContent = 'Copy blocked. Use Download.'; }
};
el('download').onclick = () => download(format === 'md' ? 'prompts.md' : 'captions.srt', output);
el('save').onclick = () => {
  download('shots.json', JSON.stringify(shots, null, 2));
  dirty = false;
};
window.addEventListener('beforeunload', e => {
  if (dirty) { e.preventDefault(); e.returnValue = true; }
});
load(stories[0]);
