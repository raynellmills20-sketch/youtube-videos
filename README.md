# youtube-videos

Workspace for making YouTube videos with [Remotion](https://www.remotion.dev) (videos in React) and [whisperX](https://github.com/m-bain/whisperX) (voiceover transcription with exact per-word timing).

## Setup (once per machine)

```bash
npm run setup
```

Installs the Node packages, ffmpeg if missing, and whisperX in its own Python 3.12 environment (`.venv-whisperx`, needs [uv](https://docs.astral.sh/uv/)). The first transcription also downloads the speech models from Hugging Face.

## Everyday use

| Task | Command |
| --- | --- |
| Preview in Remotion Studio | `npm run dev` |
| Transcribe a voiceover | `npm run transcribe -- voiceovers/my-vo.wav` |
| Render a video | `npx remotion render` |

`transcribe` writes next to the audio file:
- `<name>.words.json`: each word with start/end time in seconds
- `<name>.captions.json`: Remotion `Caption[]` for `@remotion/captions`
- `<name>.whisperx.json`: whisperX's full output

## Layout

- `src/`: Remotion compositions; `public/`: assets loaded with `staticFile()`
- `voiceovers/`: voiceover audio and transcripts (`test-sample.wav` is a test clip)
- `scripts/`: `setup.sh`, `transcribe.py`
- `.agents/skills` (linked as `.claude/skills`): Remotion's official agent skills for Claude Code

Remotion is free for individuals and teams of up to 3; larger companies need a [license](https://www.remotion.dev/docs/license).
