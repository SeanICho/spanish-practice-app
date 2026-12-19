"""Generate reusable MP3s for every authored sentence with all three approved voices."""
import hashlib, json, os, subprocess, tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
os.environ.setdefault('HF_HOME',str(ROOT/'.cache/huggingface'))
os.environ.setdefault('HF_HUB_DISABLE_TELEMETRY','1')
import numpy as np
import soundfile as sf
import torch
from kokoro import KPipeline
from misaki.espeak import EspeakG2P
lessons=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./lessons.js');process.stdout.write(JSON.stringify(window.LESSONS));"],cwd=ROOT))
bible=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./bible.js');process.stdout.write(JSON.stringify(window.BIBLE));"],cwd=ROOT))
# 성경 소단원: 본문 절, 쉬운 스페인어 해설, 단어 풀이, 단어, 회화 표현, 작문 예시
bible_texts=[t for u in bible['units'] for l in u.get('lessons',[]) if l['ready'] for t in [*[v['es'] for v in l['verses']],*[v['explain']['es'] for v in l['verses'] if v.get('explain')],*[g[0] for v in l['verses'] for g in v.get('gloss',[])],*[w[0] for w in l['words']],*[x['es'] for x in l['talk']],*[m[0] for x in l['talk'] for m in x['more']],*[x['reply'][0] for x in l['talk']],l['write']['sample']]]
texts=list(dict.fromkeys([t for l in lessons for t in [*[line[1] for line in l['lines']],l['sample']]]+['Poco a poco, se llega lejos.','Hola, ¿qué tal? Estoy aprendiendo español.']+bible_texts))
voices={'ef_dora':'Dora','em_alex':'Alex','em_santa':'Santa'}
out=ROOT/'audio/lessons';out.mkdir(parents=True,exist_ok=True)
pipeline=KPipeline(lang_code='e',repo_id='hexgrad/Kokoro-82M',device='cpu');pipeline.g2p=EspeakG2P(language='es-419');torch.set_num_threads(4)
preview=json.loads((ROOT/'audio/kokoro-preview/manifest.json').read_text())
existing={(c['voice'],c['text']):ROOT/'audio/kokoro-preview'/c['file'] for c in preview['clips']}
catalog={'version':1,'engine':'Kokoro-82M','phonemizer':'es-419','voices':voices,'entries':{}}
for i,text in enumerate(texts):
    key=hashlib.sha256(text.encode()).hexdigest()[:16]
    phonemes=pipeline.g2p(text)[0]
    if 'θ' in phonemes: raise RuntimeError(f'Unexpected theta: {text}')
    catalog['entries'][text]={'phonemes':phonemes,'files':{}}
    for voice in voices:
        filename=f'{voice}-{key}.mp3';target=out/filename
        if not target.exists():
            src=existing.get((voice,text))
            with tempfile.TemporaryDirectory() as tmp:
                if src is None:
                    chunks=[r.audio.detach().cpu().numpy() for r in pipeline(text,voice=voice,speed=1)]
                    if not chunks: raise RuntimeError(text)
                    samples=np.concatenate(chunks)
                    if not np.isfinite(samples).all() or np.max(np.abs(samples))<.001: raise RuntimeError(text)
                    src=Path(tmp)/'source.wav';sf.write(src,samples,24000)
                subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(src),'-codec:a','libmp3lame','-b:a','96k',str(target)],check=True)
        catalog['entries'][text]['files'][voice]=f'audio/lessons/{filename}'
    print(f'{i+1}/{len(texts)}: {text}',flush=True)
(ROOT/'audio/catalog.js').write_text('window.LESSON_AUDIO = '+json.dumps(catalog,ensure_ascii=False,separators=(',',':'))+';\n')
print(f'Done: {len(texts)} texts, {len(texts)*3} files',flush=True)
