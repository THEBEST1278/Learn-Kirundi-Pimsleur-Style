// Songs for the Song tab. There is no Kirundi song here whose words are both free to use and certain
// enough to teach, so for now these are short chants written for this app, to the rhythm of counting
// and greeting games, sung or spoken. A native speaker can add traditional songs later (docs/REVIEW.md).
//   sections: lines of th (Kirundi; spaces mark the pieces used for reverse building), en (meaning),
//             gloss: [English, Kirundi] pairs in English order, so the meaning lights up word by word.
//             rom is made from the spelling at the end of this file.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too.
window.SONGS = [
  {
    id: 'imibare',
    title: 'rimwe, kabiri, gatatu',
    titleEn: 'One, two, three',
    artist: 'A counting chant · written for this app',
    source: '',
    video: '',
    about: 'Count from one to ten and back, the way children count in a clapping game. Clap on every number.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'rimwe, kabiri, gatatu', en: 'one, two, three',
          gloss: [['one', 'rimwe'], ['two', 'kabiri'], ['three', 'gatatu']] },
        { th: 'kane, gatanu', en: 'four, five',
          gloss: [['four', 'kane'], ['five', 'gatanu']] },
        { th: 'gatandatu, indwi, umunani', en: 'six, seven, eight',
          gloss: [['six', 'gatandatu'], ['seven', 'indwi'], ['eight', 'umunani']] },
        { th: 'icenda, icumi!', en: 'nine, ten!',
          gloss: [['nine', 'icenda'], ['ten', 'icumi']] },
        { th: 'icumi, icenda, umunani', en: 'ten, nine, eight',
          gloss: [['ten', 'icumi'], ['nine', 'icenda'], ['eight', 'umunani']] },
        { th: 'indwi, gatandatu, gatanu', en: 'seven, six, five',
          gloss: [['seven', 'indwi'], ['six', 'gatandatu'], ['five', 'gatanu']] },
        { th: 'kane, gatatu, kabiri, rimwe!', en: 'four, three, two, one!',
          gloss: [['four', 'kane'], ['three', 'gatatu'], ['two', 'kabiri'], ['one', 'rimwe']] },
      ] },
    ],
    words: [
      { id: 'song-imibare', en: 'numbers', th: 'imibare' },
      { id: 'song-guharura', en: 'to count', th: 'guharura' },
    ],
  },
  {
    id: 'iminsi',
    title: 'ku wa mbere, ku wa kabiri',
    titleEn: 'The days of the week',
    artist: 'A days-of-the-week chant · written for this app',
    source: '',
    video: '',
    about: 'The days of the week are counted in Kirundi: Monday is the first, Tuesday the second. Only Sunday has a name of its own.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'ku wa mbere, ku wa kabiri', en: 'Monday, Tuesday',
          gloss: [['Monday', 'ku wa mbere'], ['Tuesday', 'ku wa kabiri']] },
        { th: 'ku wa gatatu, ku wa kane', en: 'Wednesday, Thursday',
          gloss: [['Wednesday', 'ku wa gatatu'], ['Thursday', 'ku wa kane']] },
        { th: 'ku wa gatanu, ku wa gatandatu', en: 'Friday, Saturday',
          gloss: [['Friday', 'ku wa gatanu'], ['Saturday', 'ku wa gatandatu']] },
        { th: "ku w'iyinga, tuja gusenga!", en: "Sunday, we go to pray!",
          gloss: [['Sunday', "ku w'iyinga"], ['we go', 'tuja'], ['to pray', 'gusenga']] },
      ] },
    ],
    words: [
      { id: 'song-imisi', en: 'days', th: 'imisi' },
      { id: 'song-gusenga', en: 'to pray', th: 'gusenga' },
    ],
  },
  {
    id: 'amahoro',
    title: 'amahoro, amakuru?',
    titleEn: 'Peace, what news?',
    artist: 'A greeting chant · written for this app',
    source: '',
    video: '',
    about: 'A call and answer, like the greetings you hear on every path in Burundi. One person sings the question, everyone answers.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'amahoro, amakuru?', en: 'peace, what news?',
          gloss: [['peace', 'amahoro'], ['what news', 'amakuru']] },
        { th: 'ni meza, ni meza!', en: "it's good, it's good!",
          gloss: [["it's good", 'ni meza']] },
        { th: 'urakomeye? ndakomeye!', en: "are you well? I'm well!",
          gloss: [['are you well', 'urakomeye'], ["I'm well", 'ndakomeye']] },
        { th: 'Imana ishimwe!', en: 'praise God!',
          gloss: [['God', 'Imana'], ['praised', 'ishimwe']] },
      ] },
    ],
    words: [
      { id: 'song-indirimbo', en: 'a song', th: 'indirimbo' },
      { id: 'song-kuririmba', en: 'to sing', th: 'kuririmba' },
    ],
  },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
