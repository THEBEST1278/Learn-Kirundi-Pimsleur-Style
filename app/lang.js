// The language this app teaches. Everything the engine (app.js) needs to know about Kirundi is here.
(function () {
  const api = {
    code: 'rn',
    // Browsers have no Kirundi voice and no Kirundi speech recognition. Swahili is the nearest they have:
    // it is used only if the recorded audio is missing, and for the optional "check my speaking".
    bcp47: 'sw-TZ',
    name: 'Kirundi',
    dir: 'ltr',
    // The two people in every conversation. The male voice is Meta's Kirundi voice (MMS); the female
    // voice is the same voice raised in pitch, until native recordings replace them.
    speakers: { male: 'Eric', female: 'Aline' },
    testPhrase: 'amahoro! amakuru?',
    // Anything that is not part of a word. The apostrophe stays, so n'umukobwa and s'umwami are one
    // word each, as they are said.
    notLetters: /[^A-Za-z'’]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-z]/,
    // The pronunciation guide has one guide word per Kirundi word, syllables split by hyphens: ah-mah-hoh-roh.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare loosely, without capitals, apostrophes or punctuation.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"«»-]/g, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-kirundi-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` make the sound of the card `it` (one true / false per
    // character), so they can stand out and light up: the c in cumi, the ny in inyama.
    //   a vowel: its first place in the word
    //   a spelling: everywhere it is, and everywhere its other spellings are (it.also)
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      if (it.kind === 'vowel') {
        const i = low.indexOf(it.th.toLowerCase());
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(s => [...s.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          // c alone: not the c of a longer spelling the card is not about (none in Kirundi but keep it simple)
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', consonant: 'spelling', nasal: 'sound that starts with n or m' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the five vowels, the spellings that sound different from English, and the sounds that start with n or m, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // The pronunciation guide, made from the spelling (Kirundi is written as it is said). One guide word
    // per Kirundi word, syllables split by hyphens, vowels in English spelling: a as in father, eh as in
    // bed, ee as in see, o as in go, oo as in food; c is ch, and g is always hard (gh before e and i). Punctuation stays where it is.
    //   amahoro → a-ma-ho-ro · urakoze → oo-ra-ko-zeh · cumi → choo-mee · umuntu → oo-moon-too
    // Kirundi is a tone language: the guide cannot show the tones, so listen for them.
    romanize(text) {
      const V = { a: 'a', e: 'eh', i: 'ee', o: 'o', u: 'oo' };
      const word = w => {
        const low = w.toLowerCase().replace(/[’']/g, '');
        // syllables: consonants up to and including a vowel; a leftover tail joins the last one
        const syl = low.match(/[^aeiou]*[aeiou]/g) || [low];
        const tail = low.slice(syl.join('').length);
        if (tail) syl[syl.length - 1] += tail;
        // a nasal before another consonant (not y or w) closes the syllable before it: oo-moon-too
        for (let k = 1; k < syl.length; k++) {
          const m = syl[k].match(/^([mn])([^aeiouyw])/);
          if (m && !/^n[y]/.test(syl[k])) { syl[k - 1] += m[1]; syl[k] = syl[k].slice(1); }
        }
        return syl.map(s => s
          .replace(/c/g, 'ch').replace(/g(?=[ei])/g, 'gh')
          .replace(/[aeiou](?=[mn]?$)/, v => (v === 'e' && /[mn]$/.test(s) ? 'e' : V[v]))).join('-');
      };
      return text.replace(/[A-Za-z’']+/g, word);
    },

    // Kirundi has no masculine and feminine: the same words are said by and to a man or a woman.
    // The marks still work if a phrase ever needs them:
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
