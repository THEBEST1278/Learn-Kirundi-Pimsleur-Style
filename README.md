# Learn Kirundi by Ear

*Kwiga ikirundi*

A free, audio-first course in **Kirundi** (Ikirundi, the language of Burundi) for English speakers. It
works like Pimsleur and Anki combined: **you learn by listening and speaking, with no reading required
at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for Kirundi.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes on how Kirundi says the letters.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Kirundi → English, trains the ear) and *How do you say…?* (English →
  Kirundi, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Eric and Aline
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from its
  end, saying the line before you hear it, lines coming back at growing intervals, and the conversation
  again at the end.
- **Letters** teaches how Kirundi says the alphabet you already know ([app/letters.js](app/letters.js)):
  the five pure vowels, the spellings that sound different from English (*c*, *j*, *ny*, *sh*, the *r*,
  *bw*, *rw*, *ts*, *vy*), and the m and n sounds that start so many words (*mb*, *nd*, *ng*, *nz*,
  *nk*, *mp*). **Read** shows phrases you already know by ear, written, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: sound pairs (*inama* / *inyama*,
  *amata* / *amazi*, *gatanu* / *gatandatu*) and new sentences made only of words you know.
- **Word families** (Words › Families): Kirundi builds words from pieces. *umu-* is one person,
  *aba-* people, *iki-* a thing, *ibi-* things, *ku-* to (a verb), *si-* not, *-zo-* will. *Umuntu* a
  person, *abantu* people; *Uburundi* Burundi, *umurundi* a Burundian, *ikirundi* the language.
- **Songs:** three short chants written for this course, taught line by line: counting to ten, the days
  of the week, and a greeting song.
- **Follow along:** while Kirundi plays, the text and its pronunciation guide are shown with the word
  being spoken lit up. Tap a word to hear it on its own and see what it means.

### The pronunciation guide

Kirundi is written the way it sounds, so the guide is made from the spelling
(`LANG.romanize` in [app/lang.js](app/lang.js)), split into syllables: *a* is *a*, *e* is *eh*, *i* is
*ee*, *o* is *o*, *u* is *oo*, *c* is *ch*, and *g* before *e* or *i* is *gh* (always hard). *Amahoro* is
*a-ma-ho-ro*, *umuntu* is *oo-moon-too*, *icayi* is *ee-cha-yee*. Kirundi has high and low tones, and
long and short vowels, which the standard spelling doesn't show; the guide doesn't either. Copy a
native speaker.

### One form for everyone

Kirundi words don't change for men and women, so the him-or-her settings of the other courses are
switched off. You pick whose voice gives your answers: Eric's or Aline's.

### The voices

There is no Kirundi voice from Microsoft, Google or Apple. The computer voice is Meta's open MMS
text-to-speech model for Kirundi, [facebook/mms-tts-run](https://huggingface.co/facebook/mms-tts-run)
(licence CC BY-NC 4.0). Eric is that voice; Aline is the same voice raised in pitch with
[WORLD](https://github.com/mmorise/World) (`tools/generate_audio.py`). Every take comes out a little
different, so `tools/pick_takes.py` makes several takes of each phrase, lets Meta's speech recognizer write
down what it hears, and keeps the clearest. It is still a computer: it has no question intonation (a question
sounds like a statement), its tones are only partly right, and it may blur a very short word.
Recordings by native speakers are the real fix, and the app is built for them: see below.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html); the
steps are in [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **The engine** works for Kirundi: the MMS computer voices (Eric and Aline), follow-along text with
  the pronunciation guide, native speaker audio, sync between devices.
- **A1, Units 1 to 24:** greetings, getting by, numbers and money, want / have / can, question words,
  food and the market, places and getting around, about you, family, days and time, weather, feelings,
  health, the phone, faith, reactions, home, Burundi, describing things, work.
- **A2, Units 25 to 30:** the past (two units), the future, to + verb, but / because / then, telling a
  story.
- **Letters**, Sounds and Read, a printable chart; **Listen** (8 sound pairs, new sentences in 30 sets);
  9 word families; three chants.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
we are least sure of. The content draws on Elizabeth Cox's *Kirundi Book I* (revised 2020 by Martin
Philipps) and on the public [learn-kirundi](https://github.com/Masta-dar/learn-kirundi) project.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Kirundi the engine needs: codes, voices, the pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          spelling and sounds, for the Letters tab
app/tones.js            the sound pairs for Listen › Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py; CC BY-NC 4.0, as the MMS model)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
{ id: 'want-tea', en: 'I want tea', th: 'ndashaka icayi' },
```

The pronunciation guide (`rom`) is made from the spelling when it is left out. Then:

```sh
pip install torch transformers scipy pyworld "setuptools<81"
node tools/check_course.js          # catch mistakes: missing meanings, duplicates
python tools/pick_takes.py          # choose the clearest take of each new phrase (slow, optional)
python tools/generate_audio.py      # computer voices for every new phrase (downloads the MMS model)
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

The app and course: CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
The computer voice recordings in `audio/male` and `audio/female` are made with Meta's MMS model and
share its licence, CC BY-NC 4.0: free to use, not for commercial use.
