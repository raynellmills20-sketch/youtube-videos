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
- **Rendering in a Claude cloud session:** Remotion can't download its own browser there, and Google Fonts are blocked for the headless browser, so pass `--browser-executable=/opt/pw-browsers/chromium_headless_shell` to `npx remotion render`/`still`. Fonts live in `public/fonts/` and load with `@remotion/fonts` (works offline).

## Videos
- `BackTo1995` (`src/back-to-1995/`): "What If You Went Back to 1995 Knowing Every Invention of the Next 30 Years?" Script, ElevenLabs takes and whisperX timings are in `videos/01-back-to-1995/`; take A is used (`public/back-to-1995/voiceover.mp3`). Scene start frames in `BackTo1995.tsx` and beat times in `scenes.tsx` come from take A's word timings, so re-time them if the voiceover changes.
- `Peasant1348` (`src/peasant-1348/`): "What If You Woke Up a Peasant in 1348, but Remembered Everything?" Script, takes, timings, thumbnails and upload text are in `videos/02-peasant-1348/`; take A is used (`public/peasant-1348/voiceover.mp3`). Scene start frames are in `timing.ts`; beats in `scenes.tsx` are written as voiceover seconds and converted with `local(scene)`. Reuses the UI kit and captions from `src/back-to-1995/`.
- `RewindYourDay` (`src/rewind-your-day/`): "What If You Could Rewind Your Day Once, but Only Once?" Same layout as `Peasant1348` (`timing.ts`, `local(scene)`); files in `videos/03-rewind-your-day/`, voice in `public/rewind-your-day/voiceover.mp3`. Reuses the layout helpers exported from `src/peasant-1348/scenes.tsx`.
- `OneDay1026` (`src/one-day-1026/`): "What If You Lived 1,000 Years Ago for One Day?" Same layout as `RewindYourDay`; files in `videos/04-one-day-1026/`, voice in `public/one-day-1026/voiceover.mp3`. Reuses props from the 1348 and rewind videos.
- Thumbnails are Remotion Stills (`<Video>-ThumbnailA/B`, 1280×720), rendered with `npx remotion still`.
