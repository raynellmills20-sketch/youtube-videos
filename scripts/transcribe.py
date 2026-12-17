"""Transcribe a voiceover with whisperX and save word-level timestamps.

Usage:  .venv-whisperx/bin/python scripts/transcribe.py voiceovers/my-vo.wav [--model small.en] [--language en]

Writes next to the audio file:
  <name>.whisperx.json  - full whisperX output (segments + words with start/end seconds)
  <name>.words.json     - flat list: [{"word", "start", "end", "score"}]
  <name>.captions.json  - Remotion @remotion/captions Caption[] (text, startMs, endMs, timestampMs, confidence)
"""
import argparse, json, os, pathlib
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")  # use classic HF downloads
os.environ.setdefault("PYANNOTE_METRICS_ENABLED", "0")  # no telemetry
import whisperx

p = argparse.ArgumentParser()
p.add_argument("audio")
p.add_argument("--model", default="small.en")
p.add_argument("--language", default="en")
p.add_argument("--align-model", default=None, help="wav2vec2 model for word timing (English default: facebook/wav2vec2-base-960h)")
p.add_argument("--device", default="cpu")
p.add_argument("--compute-type", default="int8")
a = p.parse_args()

audio_path = pathlib.Path(a.audio)
audio = whisperx.load_audio(str(audio_path))
model = whisperx.load_model(a.model, a.device, compute_type=a.compute_type, language=a.language)
result = model.transcribe(audio, batch_size=8, language=a.language)
align_model, meta = whisperx.load_align_model(language_code=a.language, device=a.device,
    model_name=a.align_model or ("facebook/wav2vec2-base-960h" if a.language == "en" else None))
result = whisperx.align(result["segments"], align_model, meta, audio, a.device, return_char_alignments=False)

words = []
for seg in result["segments"]:
    for w in seg.get("words", []):
        if "start" in w and "end" in w:
            words.append({"word": w["word"], "start": round(w["start"], 3), "end": round(w["end"], 3), "score": round(w.get("score", 0), 3)})

captions = [{"text": (" " if i else "") + w["word"], "startMs": round(w["start"] * 1000), "endMs": round(w["end"] * 1000),
             "timestampMs": round((w["start"] + w["end"]) * 500), "confidence": w["score"]} for i, w in enumerate(words)]

stem = audio_path.with_suffix("")
for suffix, data in [(".whisperx.json", result), (".words.json", words), (".captions.json", captions)]:
    pathlib.Path(f"{stem}{suffix}").write_text(json.dumps(data, indent=2, default=float))

for w in words:
    print(f'{w["start"]:7.3f}s -> {w["end"]:7.3f}s  {w["word"]}')
print(f"\nSaved {len(words)} words to {stem}.words.json and {stem}.captions.json")
