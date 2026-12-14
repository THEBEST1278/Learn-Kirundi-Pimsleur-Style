// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how Burundians
// say it. Kirundi spelling is very regular: every letter is said, always the same way, so once these
// sounds are known, any word can be read aloud. There is no l, q or x (except in borrowed words).
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide (made from the spelling at the end of this file)
//   kind    – 'vowel', 'consonant' (a spelling) or 'nasal' (a sound that starts with n or m)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   also    – other spellings of the same sound, lit up in words too
//   note    – optional, shown and said
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Vowels',
        items: [
          S('vowel', 'a', 'amazi', 'ah', 'a is ah, as in father', ex('abana', 'children')),
          S('vowel', 'e', 'ego', 'eh', 'e is eh, as in bed, or a little closer to the ay of say, but short', ex('neza', 'well, nicely')),
          S('vowel', 'i', 'ifi', 'ee', 'i is ee, as in see, but short', ex('inzira', 'path, road')),
          S('vowel', 'o', 'oya', 'oh', 'o is oh, with no w at the end', ex('ijoro', 'night')),
          S('vowel', 'u', 'ubu', 'oo', 'u is oo, as in food', ex('umuntu', 'person'),
            { note: 'a vowel can be long or short, and the pitch of the voice can go up or down on it. The spelling does not show either: listen for them' }),
        ],
      },
      {
        key: 'consonants-1', title: 'Sounds 2 · c, sh, j, ny, g',
        items: [
          S('consonant', 'c', 'icumi', 'ch', 'c is always ch, as in church', ex('icayi', 'tea')),
          S('consonant', 'sh', 'ishure', 'sh', 'sh is sh, as in shop', ex('ndashaka', 'I want')),
          S('consonant', 'j', 'ejo', 'j', 'j is j, as in jam. Some people say it softer, like the s in measure', ex('ijambo', 'word')),
          S('consonant', 'ny', 'inyama', 'ny', 'ny is one sound, as in canyon', ex('umunyu', 'salt')),
          S('consonant', 'g', 'igitoke', 'g', 'g is always hard, as in go, even before e and i', ex('kugenda', 'to go')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sounds 3 · r, bw, rw, ts, vy',
        items: [
          S('consonant', 'r', 'urakoze', 'r', 'r is a quick tap of the tongue, between an r, an l and a d. There is no separate l in Kirundi', ex('ijuru', 'sky')),
          S('consonant', 'bw', 'imbwa', 'bgw', 'bw sounds almost like bgw: a little g slips in between the b and the w', ex('umukobwa', 'girl, daughter')),
          S('consonant', 'rw', 'urwara', 'rgw', 'rw has a soft g between the r and the w', ex('ndarwaye', "I'm sick")),
          S('consonant', 'ts', 'icatsi', 'ts', 'ts is ts, as in cats', ex('umwotsi', 'smoke')),
          S('consonant', 'vy', 'ivyiza', 'vy', 'vy is v and y together, in one go', ex('abavyeyi', 'parents')),
        ],
      },
      {
        key: 'nasals', title: 'Sounds 4 · n and m before another sound',
        items: [
          S('nasal', 'mb', 'imboga', 'mb', 'mb: hum the m into the b. In Kirundi many words start this way', ex('imbuto', 'fruit')),
          S('nasal', 'nd', 'ndashaka', 'nd', 'nd: start with the n, straight into the d. Ndi, I am, starts this way', ex('indwi', 'seven')),
          S('nasal', 'ng', 'ingoma', 'ng', 'ng: n and a hard g, as in finger, not as in singer', ex('ngiye', "I'm going")),
          S('nasal', 'nz', 'inzu', 'nz', 'nz: n straight into z', ex('inzira', 'path, road')),
          S('nasal', 'nk', 'inka', 'nk', 'nk: n straight into k, as in thank', ex('inkoko', 'chicken')),
          S('nasal', 'mp', 'impene', 'mp', 'mp: m straight into p', ex('umpamagare', 'call me')),
        ],
      },
    ],
  };

  // The pronunciation guide comes from the spelling (app/lang.js: romanize).
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
