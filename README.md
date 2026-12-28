# Spanish from zero to B1

[![CI](https://github.com/warfield2016/spanish-zero-to-b1/actions/workflows/test.yml/badge.svg)](https://github.com/warfield2016/spanish-zero-to-b1/actions/workflows/test.yml)

A free vocabulary and grammar course for English and Russian speakers. It runs as a Farcaster mini app and as a normal website.

**Open it: https://spanish-zero-to-b1.vercel.app**

![The course home page, a lesson, the language insights and the games](docs/app.jpg)

Many Spanish words are close to English ones you already know: nation becomes *nación*, reality becomes *realidad*. The course starts from those links, so you learn rules that unlock many words at once instead of memorizing lists.

The explanations come in **English or Russian**. The Russian isn't a translation of the English: it compares Spanish with Russian, where *me gusta el café* is simply «мне нравится кофе». In Russian, a word card shows the Spanish, the Russian and the English meaning.

## What's in it

| Level | Words | Sessions |
|---|---|---|
| A1 | 490 | 27 |
| A2 | 867 | 38 |
| B1 | 1,287 | 55 |
| **Total** | **2,644 words** | **120 sessions** |

- **Start from zero:** 12 short lessons for a complete beginner, with 43 drills. The alphabet, reading rules, stress, gender, plurals, the first verbs, and how to remember words. They come before the A1 words.
- **36 language insights** with 105 drills. Each explains why Spanish works the way it does, from dropping "I" to the subjunctive.
- **Recorded audio** for every word, example and insight sentence: 3,188 clips.
- **Five question types:** pick the meaning, pick the Spanish, listen and pick, type it, and listen and type. Typing forgives a missing accent or a small typo and shows the right spelling.
- **Spaced review:** a word counts as mastered after right answers on three different days. Reviews then come further and further apart.
- **Games:** Match, against the clock, and Lightning, 60 seconds of right or wrong.
- **Motivation:** a daily goal, streaks, 27 badges, and a test with a certificate for each level.

There is no official word list for A1 to B1, so the words were chosen to cover the core vocabulary and grammar expected at each level. The certificate is for this course, not the DELE exam.

## How it works

The page is plain HTML and JavaScript with no build step. Two small server functions handle accounts and sync progress between devices.

```
index.html                 the app
words*.js                  the words, one line each
grammar.js                 the language insights and drills
start.js                   the 12 first lessons
ru/                        all of the above in Russian, loaded only when it's switched on
audio/                     the clips, and the list of them
merge.js                   combines progress from two devices
api/                       accounts and sync
manifests/                 the Farcaster mini app listing
```

## Your progress

- **In the browser:** progress is saved as you go. A spare copy is kept once a day, in case the main one is damaged.
- **With an account:** sign in with an email address or a username, plus a password. Creating an account saves the progress on your device to it. The address is only a name: it isn't verified and nothing is sent to it, so keep the recovery code. It is the only way to reset a password.
- **On a shared device:** every account keeps its own progress. Signing out clears the screen for the next person, and yours comes back when you sign in.
- **As a file:** download a backup, and restore it on any device. Restoring adds to what is there.
- **In Farcaster:** progress syncs to your Farcaster account, unless you sign in with a username. You can turn that off or delete the synced copy.

To move progress from the old address (puente-a1-spanish.vercel.app) or from Farcaster, open the course there, sign in to your account, then sign in here.

`merge.js` runs in both the page and the server, so every device combines progress the same way. If two devices sync at once, neither overwrites the other.

## Run it

```bash
git clone https://github.com/warfield2016/spanish-zero-to-b1
cd spanish-zero-to-b1
python3 -m http.server 8000   # then open http://localhost:8000
npm test                      # checks the words, audio files, accounts and sync
```

To host your own copy, deploy the folder to Vercel. For accounts and sync, connect an Upstash Redis store to the project and set `APP_DOMAINS` to your address. For Farcaster, sign your own listing in `manifests/`, because the ones here only work for my addresses.

## Edit the words

Each word is one line:

```
Spanish|English|memory hook|example|example in English
```

Spanish entries must be unique across all levels, because progress is saved per word. The tests fail if a published word disappears. To correct a spelling, add the old and new spelling to `RENAMED` in `index.html`. After adding words, run `npm run keys`, and add the Russian line in the same place in `ru/`:

```
Spanish|Russian|memory hook for Russian speakers|example in Russian
```

The tests fail if the two files don't match. After changing a word, record a new clip and update `audio/index.json`.

## Audio

Made with [Piper](https://github.com/OHF-Voice/piper1-gpl) and the `es_MX-claude-high` voice from [piper-voices](https://huggingface.co/rhasspy/piper-voices) by HirCoir. The clips that only the first lessons use were made with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) and its `ef_dora` voice (Apache 2.0).
