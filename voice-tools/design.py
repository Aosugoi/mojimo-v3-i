"""Create an original native-language reference voice from a written description."""
import json, sys, time, torch, soundfile as sf
from voxcpm import VoxCPM
c = next(x for x in json.load(open("voice-tools/cast.json", encoding="utf-8")) if x["id"] == sys.argv[1])
torch.manual_seed(17)
m = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False, device="cpu", optimize=False)
t = time.time()
w = m.generate(text=f"({c['desc']}){c['ref']}", cfg_value=2.0, inference_timesteps=10, max_len=400, retry_badcase_max_times=1)
sr = m.tts_model.sample_rate
sf.write(f"ref-{c['id']}.wav", w, sr)
print(c["id"], "seconds of audio", len(w) / sr, "took", time.time() - t)
