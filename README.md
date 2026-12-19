# Un poquito — a little Spanish every day

**[Start practicing](https://seanicho.github.io/spanish-practice-app/)**

Practice Spanish through 26 everyday scenes, with explanations in English. The target is Mexican Spanish, but the phrases work in many other regions too.

1. Listen to a Spanish dialogue and check the meaning. Play it line by line, slow it down, repeat it three times, or hide the English.
2. Open “Grammar & usage notes” under any line for verb forms, similar phrases, replies and more examples.
3. Write your own version for your situation and compare it with a sample answer.
4. Say it out loud, and optionally record yourself (up to 60 seconds) to listen back.
5. Star phrases to save them, then recall them from the English and mark how well you remembered.

## Bible reading

Read 2–4 verses a day out loud. Then learn every important grammar point in the passage (commands, the future tense, reflexive verbs and so on, not just one), pick up phrases you can use right away in daily life and at church, and write a sentence or two. Every word of each verse has a gloss, and verbs always show their infinitive and present-tense forms.

Under each verse, **“En palabras sencillas”** explains what the verse means in one or two sentences of easy Spanish. You can play it aloud, read the English translation, and check its key words. These explanations are written by this app, not quoted from a Bible or a commentary.

The course has 8 units split into 129 mini-lessons of 1–5 verses each (461 verses in all). Every mini-lesson is listed with its passage; they open one at a time as their text is added, starting with Unit 1 (Psalms, Proverbs and Ecclesiastes).

The Spanish text is from *La Santa Biblia, Nueva Traducción Viviente*, © Tyndale House Foundation, 2010. Todos los derechos reservados. To stay within the copyright holder’s quotation allowance (no more than 500 verses in the whole app, and never a complete book of the Bible), the app includes only verses chosen for learning, and an automated test checks the limit. Each mini-lesson links to the full chapter on an external site. The English translations are this app’s own study translations.

## Audio and your data

Lesson dialogues, sample answers, the daily quote and the Bible readings and explanations play MP3s generated locally with Kokoro. The default voice is Dora; you can switch to Alex or Santa in Settings. The same voice is used for line-by-line playback, the whole dialogue, repeat ×3, slow mode and the phrasebook. Playing these files needs no account and no speech API.

Mexican Spanish is the learning target, and the audio uses Latin American phoneme processing (es-419). It is AI-generated speech and has not been reviewed by a native speaker for a Mexican accent.

Sentences you write yourself are read with your **device’s voice**. es-MX is chosen automatically, and you can pick a voice from another region in Settings. Depending on your device settings, that voice may be processed by an outside service. This is separate from recording, and the app does not correct your writing or score your pronunciation.

Progress, writing and saved phrases stay in this browser’s local storage. Before switching devices or clearing browser data, export a JSON backup in Settings. Microphone recordings are never sent to a server, and they disappear when you reload. To keep one, save it as a file right after recording.

## Development and deployment

This is a plain HTML, CSS and JavaScript app with no front-end build step. Local testing runs on Docker Compose. See [ARCHITECTURE.md](ARCHITECTURE.md) for the code structure and how to add features.

### Running locally

Start Docker Desktop, then set up a local certificate and domain once (macOS):

```sh
brew install mkcert nss
./scripts/setup-local.sh
```

You may be asked for your macOS administrator password. The script trusts a local development certificate authority and adds `127.0.0.1 local.es-prac.app` to `/etc/hosts`. The certificate and private key are stored in `.certs/`, which is excluded from Git; don’t share them. Run the setup separately on each computer.

**[Open the local app](https://local.es-prac.app)** — `.app` domains require HTTPS. The app uses Docker ports 80 and 443, and HTTP redirects to HTTPS. If another service is using these ports, resolve that conflict first.

Starting and stopping after that:

```sh
docker compose up --build -d --wait
docker compose ps
docker compose logs -f app
docker compose down
```

After you edit HTML, CSS or JavaScript, just reload the browser. Source changes don’t need a rebuild. Allow microphone access to test recording over HTTPS.

The server binds to `127.0.0.1`, so only this computer can reach it. The old `localhost:8080`, the new local domain and GitHub Pages each keep separate learning progress. To move progress between them, use backup export and import in Settings. Deleting the container doesn’t delete progress stored in the browser.

To undo the setup, stop the container and delete the domain line from `/etc/hosts`. `mkcert -uninstall` removes trust in this computer’s mkcert certificate authority, so check first whether other local projects use it.

### Tests

```sh
node scripts/test-data.cjs   # checks lessons, notes, Bible data and the audio catalog (no browser needed)
PLAYWRIGHT_MODULE=/path/to/node_modules/playwright \
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
node scripts/test-app.cjs    # browser tests of the learning flows (no Docker or server needed)
```

`test-app.cjs` serves the repository files directly through Playwright, so you don’t need to start the app. To check real audio playback, start Docker and run `scripts/verify-lesson-audio.cjs`.

### Deployment

Lesson content lives in `lessons.js`. Keep existing scene IDs and dialogue line order unchanged, because saved progress refers to them. GitHub Pages deploys from the root of the `main` branch.

## Comparing Kokoro voice samples

With Docker running, the [voice comparison page](https://local.es-prac.app/voice-preview.html) plays a café dialogue and pronunciation test sentences in Dora, Alex and Santa. You can also get there from Settings in the app.

The samples are AI-generated WAV files made locally; playing them needs no account or API. They use Latin American phoneme processing (es-419) and have not been verified for a Mexican accent. The same three voices are available for the lessons. See `audio/kokoro-preview/README.md` for how they were generated and model details.

### Firefox certificate errors

Firefox and Firefox Developer Edition use their own certificate store. On macOS, run `brew install nss`, then `TRUST_STORES=nss mkcert -install`, and fully quit and reopen Firefox. Don’t turn off HSTS or certificate checks.

### Regenerating all lesson audio

```sh
.venv-kokoro/bin/python scripts/generate-lesson-audio.py
```

This reads the dialogues and sample answers in `lessons.js`, the ready Bible mini-lessons in `bible.js` (verses, explanations, glosses, words, phrases and writing samples) and the shared sentences, and writes MP3s to `audio/lessons/` and the index to `audio/catalog.js`. File names are text hashes, so existing files are reused. If you change the model, phoneme processing or speed, back up the old files before regenerating. If lesson audio is missing or fails to play, the app shows an error instead of silently switching to the device voice.

## Extra everyday collection

Twelve more scenes: greeting a friend, agreeing to a plan, getting past someone, asking for help, asking for the check, splitting the bill, taking leftovers home, mealtime greetings, Wi-Fi, getting change, declining a bag and checking whether a seat is free. All 78 dialogue lines and each scene’s sample answer can be played in all three voices. Existing scene IDs and line order are unchanged.

Sources for the meaning and usage of `¿Qué onda?`, `¡Órale!`, `Provecho` and `echar una mano` are listed under “Regions & register” in each lesson. The dictionaries and research are there to confirm how the expressions are used; the dialogues themselves are written for learning. Checking regional usage sources does not mean a native speaker reviewed the dialogues or audio. The other scenes use general everyday phrases that also work in Mexico, and they are not labeled as Mexico-only slang.
