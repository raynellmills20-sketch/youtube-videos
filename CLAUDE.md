# YouTube video workspace

- **First time on a machine:** run `npm run setup` (Node packages, ffmpeg, whisperX env).
- **Remotion 4** project (`src/`, `public/`). Remotion's official agent skills live in `.agents/skills` (linked as `.claude/skills`); start with `remotion-best-practices` before writing compositions. `@remotion/captions` is installed.
- Preview: `npm run dev` (Remotion Studio, port 3000). Render: `npx remotion render`.
- **Voiceovers** go in `voiceovers/`. Transcribe with word timings:
  `npm run transcribe -- voiceovers/<file>.wav` (options: `--model small.en|medium.en|large-v3`, `--language`).
  Outputs next to the audio: `<name>.words.json` (word/start/end seconds), `<name>.captions.json` (Remotion `Caption[]`, ms), `<name>.whisperx.json` (full result).
  To use in Remotion, copy the audio + captions JSON into `public/` and load with `staticFile()`.
- whisperX runs in its own Python 3.12 env `.venv-whisperx` (CPU, int8). English word timing uses `facebook/wav2vec2-base-960h` from Hugging Face. NLTK `punkt_tab` data is in `.venv-whisperx/nltk_data`.
- ffmpeg is at `/usr/bin/ffmpeg`.
