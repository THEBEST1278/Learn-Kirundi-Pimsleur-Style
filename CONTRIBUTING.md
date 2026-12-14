# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Kirundi:** Kirundi as people say it in Burundi today, in everyday situations, in the
  standard spelling (*ishure*, *umusi*, *uyu musi*, *vyiza*).
- **Lowercase:** write the Kirundi in lowercase except names (Imana, Uburundi, Gitega), so a tapped
  word always finds its meaning in `app/lexicon.js`. Words joined by an apostrophe (*n'umukate*,
  *kw'ishure*, *ku w'iyinga*) are one word each, and the voices say them as one.
- **Pronunciation guide:** leave `rom` out; it is made from the spelling (`LANG.romanize` in
  `app/lang.js`). Give a `rom` only when the spelling would mislead.
- **No gender forms:** Kirundi words don't change for men and women, so the `{male|female}` marks of
  the other courses are not used.
- **Check your work:** `node tools/check_course.js` catches duplicates and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
