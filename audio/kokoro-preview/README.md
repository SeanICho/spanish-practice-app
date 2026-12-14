# Kokoro Spanish comparison

Generated locally with [hexgrad/Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), an Apache-2.0-licensed model, using kokoro 0.9.4. These are synthesized voices, not recordings of native speakers. Voice names: ef_dora, em_alex, em_santa. Learning target: Mexican Spanish (es-MX). Phoneme backend: espeak-ng es-419 (Latin America). Normal synthesis speed: 1; 24 kHz PCM WAV.

Upstream lists Spanish voices, but does not identify them as Mexican or Latin American. The upstream default uses espeak-ng `es`; this generator overrides the phoneme backend with `misaki.espeak.EspeakG2P(language="es-419")`. Do not label these clips as verified Latin American pronunciation. `gracias`, `centro`, and `azúcar` in the comparison sentence help assess s/θ pronunciation; that alone does not establish the speaker's regional accent. Upstream also notes short-utterance quality limitations.

Regenerate from the project root (requires espeak-ng):

```sh
uv venv --python 3.12 .venv-kokoro
uv pip install --python .venv-kokoro/bin/python 'kokoro==0.9.4' soundfile
.venv-kokoro/bin/python scripts/generate-kokoro-preview.py
```

Model weights are cached outside the served assets under `.cache/huggingface/`, ignored by Git. The initial run downloads public weights without an account. Generated audio plays locally with no inference service or API calls. See `manifest.json` for the exact text and duration of each clip.

The original `es` backend produced `/ɡɾˈaθjas/`, `/θˈɛntɾo/`, and `/aθˈukaɾ/`. The new `es-419` backend produces `/ɡɾˈasjas/`, `/sˈɛntɾo/`, and `/asˈukaɾ/`. Generation rejects unexpected /θ/ in these sample inputs. Each clip records its phonemes in the manifest. This change supplies seseo phonemes; it does not validate the voice, prosody or resulting audio as authentically Mexican. No native-speaker acoustic review has been completed.
