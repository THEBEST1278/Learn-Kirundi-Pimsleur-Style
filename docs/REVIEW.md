# Checking the Kirundi: a guide for native speakers

The course was written by a non-native speaker from books and public word lists, so every phrase
needs a native speaker's eye before learners rely on it. The phrases are in
[app/course.js](../app/course.js), and the conversations for the Talk lessons are in
[app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a Burundian actually say it this way?** The course teaches everyday spoken Kirundi, not
   textbook Kirundi. If people would say it differently, change it.
2. **Spelling.** The course uses the standard spelling (*ishure*, not *ishuli*; *vyiza*, not
   *byiza*, which is Kinyarwanda).
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says it badly, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*inama* / *inyama*).
- **Word stories and families** in [app/etymology.js](../app/etymology.js): where words come from.
- **Songs** in [app/songs.js](../app/songs.js): three short chants written for the course.
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `sunday` | *ku w'iyinga* for Sunday: or *ku cumweru*? Which do people say? |
| `welcome` | *kaze!*: natural, or is *murakaza neza* the usual welcome? |
| `take-me` | *njana ku isoko*: right for "take me to the market" (to a taxi or moto driver)? |
| `lower-price` | *gabanya gato*: what people say when bargaining? |
| `wait` | *rindira gato*: natural, or *rindira gatoyi*? |
| `going-market`, `met` | *ku isoko* or *kw'isoko*? |
| `first-time` | *ni ubwa mbere ndi mu Burundi*: natural? |
| `headache` | *ndwaye umutwe*: natural, or *umutwe urandya*? |
| `malaria` | *inyonko* for malaria, or *malariya*? |
| `peace-with-you` | *amahoro abe muri mwe*: the form used in church? |
| `greet-them` | *untahirize bose*: right? |
| `cant-hear` | *sinkwumva*: right for "I can't hear you" on the phone? |
| `hot` | *harashushe*: the usual way to say it's hot? |
| `im-full` | *ndahaze*: right? |
| `got-lost` | *narazimiye*: right? |
| Hours | The course counts the hours from sunrise: *isaha imwe* is seven o'clock, *isaha sita* noon. Right? |
