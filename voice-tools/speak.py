"""Japanese lines in each reference voice. Lower cfg_weight = lighter home accent."""
import json, glob, time, torch, soundfile as sf
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
for c in json.load(open("voice-tools/cast.json", encoding="utf-8")):
    ref = glob.glob(f"refs/**/ref-{c['id']}.wav", recursive=True)
    if not ref:
        print("NO REFERENCE", c["id"]); continue
    for label, cfg in (("medium", 0.5), ("light", 0.2)):
        torch.manual_seed(17); t = time.time()
        w = m.generate(c["ja"], language_id="ja", audio_prompt_path=ref[0], cfg_weight=cfg)
        sf.write(f"out/{c['id']}-{label}.wav", w.squeeze(0).numpy(), m.sr)
        print(c["id"], label, round(w.shape[-1] / m.sr, 2), "s, took", round(time.time() - t), flush=True)
