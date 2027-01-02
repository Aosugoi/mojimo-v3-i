"""Create an original native-language reference voice from a written description."""
import json, sys, time, torch, soundfile as sf
from voxcpm import VoxCPM
c = next(x for x in json.load(open("voice-tools/cast.json", encoding="utf-8")) if x["id"] == sys.argv[1])
m = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False, device="cpu", optimize=False)
sr = m.tts_model.sample_rate
for take, seed in (("a", 17), ("b", 29), ("c", 41)):
    torch.manual_seed(seed); t = time.time()
    w = m.generate(text=f"({c['desc7']}){c['ref']}", cfg_value=2.5, inference_timesteps=10, max_len=400, retry_badcase_max_times=1)
    sf.write(f"ref-{c['id']}-7{take}.wav", w, sr)
    print(c["id"], take, "seconds of audio", len(w) / sr, "took", time.time() - t)
