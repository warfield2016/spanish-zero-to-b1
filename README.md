# Spanish from zero to B1

[![CI](https://github.com/warfield2016/spanish-zero-to-b1/actions/workflows/test.yml/badge.svg)](https://github.com/warfield2016/spanish-zero-to-b1/actions/workflows/test.yml)

A free vocabulary and grammar course for English speakers. It runs as a Farcaster mini app and as a normal website.

**Open it: https://spanish-zero-to-b1.vercel.app**

![The course home page, a lesson, the language insights and the games](docs/app.jpg)

Many Spanish words are close to English ones you already know: nation becomes *nación*, reality becomes *realidad*. The course starts from those links, so you learn rules that unlock many words at once instead of memorizing lists.

## What's in it

| Level | Words | Sessions |
|---|---|---|
| A1 | 490 | 27 |
| A2 | 867 | 38 |
| B1 | 1,287 | 55 |
| **Total** | **2,644 words** | **120 sessions** |

- **36 language insights** with 105 drills. Each explains why Spanish works the way it does, from dropping "I" to the subjunctive.
- **Recorded audio** for every word, example and insight sentence: 3,133 clips.
- **Five question types:** pick the meaning, pick the Spanish, listen and pick, type it, and listen and type. Typing forgives a missing accent or a small typo and shows the right spelling.
- **Spaced review:** a word counts as mastered after right answers on three different days. Reviews then come further and further apart.
- **Games:** Match, against the clock, and Lightning, 60 seconds of right or wrong.
- **Motivation:** a daily goal, streaks, 27 badges, and a test with a certificate for each level.

There is no official word list for A1 to B1, so the words were chosen to cover the core vocabulary and grammar expected at each level. The certificate is for this course, not the DELE exam.

## How it works

The page is plain HTML and JavaScript with no build step. One small server function syncs progress between devices.

```
index.html                 the app
words*.js                  the words, one line each
grammar.js                 the language insights and drills
audio/                     the clips, and the list of them
merge.js                   combines progress from two devices
api/                       sync, for people signed in with Farcaster
manifests/                 the Farcaster mini app listing
```

Inside Farcaster, progress syncs to your Farcaster account. You can turn that off or delete the synced copy. On the normal website, progress stays on your device.

`merge.js` runs in both the page and the server, so every device combines progress the same way. If two devices sync at once, neither overwrites the other.

## Run it

```bash
git clone https://github.com/warfield2016/spanish-zero-to-b1
cd spanish-zero-to-b1
python3 -m http.server 8000   # then open http://localhost:8000
npm test                      # checks the words, audio files and sync
```

To host your own copy, deploy the folder to Vercel. For sync, connect an Upstash Redis store to the project and set `APP_DOMAINS` to your address. For Farcaster, sign your own listing in `manifests/`, because the ones here only work for my addresses.

## Edit the words

Each word is one line:

```
Spanish|English|memory hook|example|example in English
```

Spanish entries must be unique across all levels, because progress is saved per word. After changing a word, record a new clip and update `audio/index.json`.

## Audio

Made with [Piper](https://github.com/OHF-Voice/piper1-gpl) and the `es_MX-claude-high` voice from [piper-voices](https://huggingface.co/rhasspy/piper-voices) by HirCoir.
