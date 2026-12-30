# Muse Video 2 Shot Planner

Plan a short video before spending time on renders. Write one JSON shot list and get two files: a timed Markdown prompt sheet and SRT captions for your editor. Runs offline with Node.js 20+ and no packages or API key.

## Try it in a minute

Download the repository ZIP, extract it and open a terminal in the folder. Run:

```sh
node planner.mjs example.json md > prompts.md
node planner.mjs example.json srt > captions.srt
```

[The example](example.json) tells a ten-second story about a paper boat. The camera stays low until the last shot reveals the scale of the harbor.

| Time | Shot | Caption |
| --- | --- | --- |
| 0–3.5 s | A drop frees the boat | We almost missed the tide. |
| 3.5–5.5 s | Follow the reflection | No caption |
| 5.5–10 s | Reveal the doorstep | Home before dark. |

## From prompt sheet to video

1. Copy the action, camera and sound lines for one shot from `prompts.md` into [Muse Video 2](https://muse-video.app/muse-video-2) or another video tool. Keep the same subject description across shots.
2. Generate clips separately. If the available clip lengths differ, trim each clip to its planned length in your editor.
3. Assemble in order, then import `captions.srt` at time zero. If a cut changes, update the shot duration and regenerate both files.

## Write your own shot list

Copy `example.json` and edit the array in playback order. Use UTF-8 and double quotes. A single shot looks like this:

```json
[
  {
    "seconds": 4,
    "action": "A folded red boat drifts under a leaf.",
    "camera": "Slow overhead push-in.",
    "sound": "Water tapping the paper.",
    "caption": "First voyage."
  }
]
```

- **seconds**: positive number rounded to milliseconds. Each shot must last at least 1 ms and the total must stay below 24 hours.
- **action**: required text describing what changes on screen.
- **camera** and **sound**: optional prompt directions.
- **caption**: optional single subtitle cue spanning this shot. Omit it for a gap. Captions are not added to generation prompts.

The planner does not render, upload or transmit media. It is a standalone planning utility, not the model source code or an API client.

## Development

Run `node --test planner.test.mjs`. To report a timing issue, include a minimal shot list without private material, your Node version and the expected time range.
