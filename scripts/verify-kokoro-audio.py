"""Audio integrity + independent ASR check; does NOT certify Mexican pronunciation."""
import hashlib
import json
import re
import subprocess
import unicodedata
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIR = ROOT / 'audio' / 'kokoro-preview'
CACHE = ROOT / '.cache' / 'audio-validation'
CACHE.mkdir(parents=True, exist_ok=True)
manifest = json.loads((DIR / 'manifest.json').read_text())
results = []
def words(text):
    return re.findall(r'\w+', unicodedata.normalize('NFC', text).lower())
for clip in manifest['clips']:
    src = DIR / clip['file']
    with wave.open(str(src)) as wav:
        assert wav.getframerate() == 24000 and wav.getnchannels() == 1
        assert wav.getnframes() > 2400
    assert 'θ' not in clip['phonemes']
    target = CACHE / clip['file']
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(src),'-ar','16000',str(target)], check=True)
    prefix = CACHE / src.stem
    run = subprocess.run(['whisper-cli','-m',str(ROOT / '.cache/whisper/ggml-base.bin'),'-l','es','-nt','-otxt','-of',str(prefix),'-f',str(target)], capture_output=True, text=True)
    if run.returncode:
        raise RuntimeError(run.stderr[-2000:])
    text = prefix.with_suffix('.txt').read_text().strip()
    result = {'file': clip['file'], 'sha256': hashlib.sha256(src.read_bytes()).hexdigest(), 'expected': clip['text'], 'recognized': text, 'normalizedWordsMatch': words(text) == words(clip['text'])}
    results.append(result)
    print(f"{clip['file']}: {text} | exact words: {result['normalizedWordsMatch']}", flush=True)
report = {'method': 'whisper.cpp multilingual base, Spanish, no reference prompt; punctuation/case ignored for word comparison', 'scope': 'Automated content/intelligibility screening only. ASR may be wrong; this is not native-speaker review, accent classification, or certification of Mexican pronunciation.', 'results': results}
(DIR / 'validation.json').write_text(json.dumps(report, ensure_ascii=False, indent=2)+'\n')
