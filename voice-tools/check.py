"""Transcribe each sample so unclear Japanese is caught before anyone listens."""
import json, os, subprocess, soundfile as sf
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8"); rows = []
for c in json.load(open("voice-tools/cast.json", encoding="utf-8")):
    for label in ("7a", "7b", "7c"):
        p = f"out/{c['id']}-{label}.wav"
        if not os.path.exists(p): rows.append(dict(id=c["id"], label=label, missing=True)); continue
        a, sr = sf.read(p); subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", p, "-ar", "16000", "-ac", "1", "/tmp/a.wav"], check=True); s, _ = m.transcribe(sf.read("/tmp/a.wav", dtype="float32")[0], language="ja")
        rows.append(dict(id=c["id"], label=label, seconds=round(len(a)/sr, 2), peak=round(float(abs(a).max()), 3), want=c["ja"], heard="".join(x.text for x in s)))
json.dump(rows, open("out/report-7.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1); print(json.dumps(rows, ensure_ascii=False, indent=1))
