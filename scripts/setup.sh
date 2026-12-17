#!/usr/bin/env bash
# One-time setup on a fresh machine: Node packages, ffmpeg, and whisperX (Python 3.12) in .venv-whisperx.
set -euo pipefail
cd "$(dirname "$0")/.."

npm ci --no-audit --no-fund

if ! command -v ffmpeg >/dev/null; then
  echo "Installing ffmpeg..."
  (apt-get update && apt-get install -y ffmpeg) || { echo "Install ffmpeg yourself (e.g. brew install ffmpeg)"; exit 1; }
fi

command -v uv >/dev/null || { echo "Installing uv..."; curl -LsSf https://astral.sh/uv/install.sh | sh; export PATH="$HOME/.local/bin:$PATH"; }
[ -x .venv-whisperx/bin/python ] || uv venv --python 3.12 .venv-whisperx
uv pip install --python .venv-whisperx/bin/python whisperx

# Sentence-splitting data whisperX needs (NLTK punkt_tab).
D=.venv-whisperx/nltk_data/tokenizers
if [ ! -d "$D/punkt_tab" ]; then
  mkdir -p "$D"
  curl -sSfL -o "$D/punkt_tab.zip" https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/tokenizers/punkt_tab.zip
  unzip -q -o "$D/punkt_tab.zip" -d "$D" && rm "$D/punkt_tab.zip"
fi

echo "Setup done. Try: npm run transcribe -- voiceovers/test-sample.wav"
