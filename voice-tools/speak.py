"""Japanese lines in each reference voice. Lower cfg_weight = lighter home accent."""
import json, glob, time, torch, soundfile as sf
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
for c in json.load(open("voice-tools/cast.json", encoding="utf-8")):
    for take in "abc":
        ref = glob.glob(f"refs/**/ref-{c['id']}-7{take}.wav", recursive=True)
        if not ref:
            print("NO REFERENCE", c["id"], take); continue
        torch.manual_seed(17); t = time.time()
        w = m.generate(c["ja"], language_id="ja", audio_prompt_path=ref[0], cfg_weight=0.2)
        sf.write(f"out/{c['id']}-7{take}.wav", w.squeeze(0).numpy(), m.sr)
        print(c["id"], take, round(w.shape[-1] / m.sr, 2), "s, took", round(time.time() - t), flush=True)
