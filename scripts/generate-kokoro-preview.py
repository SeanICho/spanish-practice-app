"""Generate local Spanish voice comparisons; no credentials or paid APIs required."""
import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
os.environ.setdefault('HF_HOME', str(ROOT / '.cache' / 'huggingface'))
os.environ.setdefault('HF_HUB_DISABLE_TELEMETRY', '1')

import numpy as np
import soundfile as sf
import torch
from kokoro import KPipeline
from misaki.espeak import EspeakG2P

torch.set_num_threads(4)
OUT = ROOT / 'audio' / 'kokoro-preview'
OUT.mkdir(parents=True, exist_ok=True)
LINES = [
    ('cafe-1', 'Hola, ¿me das un café con leche, por favor?', '안녕하세요, 우유 넣은 커피 한 잔 주실래요?'),
    ('cafe-2', 'Claro. ¿Para aquí o para llevar?', '그럼요. 여기서 드실 건가요, 가져가실 건가요?'),
    ('cafe-3', 'Para llevar, gracias.', '가져갈게요, 감사합니다.'),
    ('accent', 'Gracias. ¿Dónde está el centro? Quiero un café con azúcar.', '감사합니다. 중심가는 어디 있나요? 설탕 넣은 커피를 원해요.'),
]
VOICES = ['ef_dora', 'em_alex', 'em_santa']
pipeline = KPipeline(lang_code='e', repo_id='hexgrad/Kokoro-82M', device='cpu')
# es-419 supplies Latin American phonemes, not a verified Mexican voice.
pipeline.g2p = EspeakG2P(language='es-419')
manifest = {'model': 'hexgrad/Kokoro-82M', 'library': 'kokoro==0.9.4', 'language': 'e', 'phonemizer': 'es-419', 'learningLocale': 'es-MX', 'speed': 1, 'sampleRate': 24000, 'regionalAccent': 'Mexican learning target; es-419 phonemes; Mexican voice/prosody not verified', 'clips': []}
for voice in VOICES:
    combined = []
    for key, text, translation in LINES:
        phonemes = pipeline.g2p(text)[0]
        if 'θ' in phonemes:
            raise RuntimeError('Unexpected distincion in Latin American phonemes')
        chunks = [result.audio.detach().cpu().numpy() for result in pipeline(text, voice=voice, speed=1)]
        if not chunks:
            raise RuntimeError(f'No audio for {voice}/{key}')
        audio = np.concatenate(chunks)
        if not np.isfinite(audio).all() or np.max(np.abs(audio)) < .001:
            raise RuntimeError(f'Invalid audio for {voice}/{key}')
        filename = f'{voice}-{key}.wav'
        sf.write(OUT / filename, audio, 24000, subtype='PCM_16')
        manifest['clips'].append({'voice': voice, 'id': key, 'text': text, 'translation': translation, 'phonemes': phonemes, 'file': filename, 'duration': round(len(audio) / 24000, 3)})
        print(f'{voice} {key}: {len(audio)/24000:.2f}s', flush=True)
        if key.startswith('cafe'):
            combined.extend([audio, np.zeros(12000, dtype=np.float32)])
    sf.write(OUT / f'{voice}-conversation.wav', np.concatenate(combined), 24000, subtype='PCM_16')
(OUT / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
print('All voice samples generated.', flush=True)
