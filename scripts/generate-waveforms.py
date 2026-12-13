"""Run python3 scripts/generate-waveforms.py after adding or replacing MP3s.
Requires ffmpeg on PATH or the imageio-ffmpeg Python package, only for generation.
"""
from array import array
import json
from pathlib import Path
import shutil
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
ffmpeg = shutil.which("ffmpeg")
if not ffmpeg:
    from imageio_ffmpeg import get_ffmpeg_exe
    ffmpeg = get_ffmpeg_exe()

# Mirror the player's 80 normalized RMS bars from the first channel.
waveforms = {}
for path in sorted((root / "public/audio").glob("*.mp3")):
    samples = array("f")
    samples.frombytes(subprocess.check_output([
        ffmpeg, "-v", "error", "-i", str(path), "-af", "pan=mono|c0=c0",
        "-ar", "44100", "-f", "f32le", "pipe:1",
    ]))
    if sys.byteorder != "little":
        samples.byteswap()
    stride = len(samples) // 80
    bars = []
    for i in range(80):
        block = samples[i * stride:(i + 1) * stride]
        bars.append((sum(x * x for x in block) / stride) ** 0.5)
    peak = max(0.001, max(bars))
    waveforms["/audio/" + path.name] = {
        "duration": round(len(samples) / 44100, 3),
        "peaks": [round(bar / peak, 3) for bar in bars],
    }

(root / "src/content/waveforms.json").write_text(json.dumps(waveforms, indent=2) + "\n")
