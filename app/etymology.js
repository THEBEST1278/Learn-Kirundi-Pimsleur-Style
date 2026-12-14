// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Kirundi builds words from pieces: a start that says what kind of thing it is (umu- one person,
// aba- people, iki- a thing, ibi- things, ubu- a country or an idea), a root, and endings. Knowing the
// pieces makes new words easy to guess.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Kirundi, pronunciation, meaning of the piece on its own]
//          (pronunciation: null, made from the spelling at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'uburundi': { en: 'Burundi', parts: [['ubu-', null, 'the land of'], ['rundi', null, 'the Rundi people']], note: 'One root, four words: Uburundi the country, umurundi a Burundian, abarundi Burundians, ikirundi their language.' },
  'umurundi': { en: 'a Burundian', parts: [['umu-', null, 'one person'], ['rundi', null, 'Rundi']] },
  'abarundi': { en: 'Burundians', parts: [['aba-', null, 'people'], ['rundi', null, 'Rundi']] },
  'ikirundi': { en: 'the Kirundi language', parts: [['iki-', null, 'the language of, the way of'], ['rundi', null, 'Rundi']], note: 'Languages take iki-: icongereza English, igifaransa French, igiswahili Swahili.' },
  'umunyamerika': { en: 'an American', parts: [['umu-', null, 'one person'], ['nya-', null, 'of'], ['Amerika', null, 'America']], note: 'Umunya- is a person of: umunyeshure, a person of the school, a student; umunyakazi, a worker.' },
  'umunyeshure': { en: 'a student', parts: [['umunya-', null, 'a person of'], ['ishure', null, 'school']] },
  'ishure': { en: 'school', parts: [['ishure', null, 'from German Schule']], note: 'German missionaries and colonists came to Burundi in the 1890s. Older books spell it ishuli.' },
  'urusengero': { en: 'church', parts: [['uru-', null, 'a long thing, a place'], ['seng', null, 'pray (gusenga)'], ['-ero', null, 'the place where']], note: 'The place where people pray.' },
  'umwigisha': { en: 'a teacher', parts: [['umu-', null, 'one person'], ['iga', null, 'learn (kwiga)'], ['-isha', null, 'make (someone) do']], note: 'Kwiga is to learn; kwigisha, to make learn, is to teach; umwigisha is the one who teaches.' },
  'urakoze': { en: 'thank you', parts: [['u-', null, 'you'], ['-ra-', null, 'have'], ['koze', null, 'worked, done (gukora)']], note: 'Literally: you have worked, you have done (something good). Murakoze: you (all) have done.' },
  'murakoze': { en: 'thank you (polite, or to several people)', parts: [['mu-', null, 'you (all)'], ['-ra-', null, 'have'], ['koze', null, 'worked, done']] },
  'amahoro': { en: 'peace; hello', parts: [['ama-', null, 'a mass of, much'], ['horo', null, 'calm, quiet']], note: 'Peace is the greeting: may all be calm with you.' },
  'amakuru': { en: 'news; how are you?', parts: [['ama-', null, 'many'], ['kuru', null, 'big, important (-kuru)']], note: 'The important things: the news. Asking for news is asking how someone is.' },
  'ntaco': { en: "it's nothing, no problem", parts: [['nta', null, 'no, none'], ['ico', null, 'thing']], note: 'No thing: it\'s nothing.' },
  'sinzi': { en: "I don't know", parts: [['si-', null, 'not (for I)'], ['n-', null, 'I'], ['zi', null, 'know']], note: 'Si- at the start makes a no for I: sinumva, I don\'t understand; simfise, I don\'t have.' },
  'icongereza': { en: 'the English language', parts: [['iki-', null, 'the language of'], ['ongereza', null, 'English (from Swahili Kiingereza)']] },
  'isukari': { en: 'sugar', parts: [['isukari', null, 'from Swahili sukari, from Arabic sukkar']], note: 'English sugar comes from the same Arabic word.' },
  'isaha': { en: 'an hour; a clock', parts: [['isaha', null, 'from Swahili saa, from Arabic sa\'a, an hour']], note: 'That is why the hours are counted the Swahili way: the first hour is seven in the morning, an hour after sunrise.' },
  'ameza': { en: 'table', parts: [['ameza', null, 'from Swahili meza, from Portuguese mesa']], note: 'A word that travelled from Portugal to the East African coast, and inland to Burundi.' },
  'imodoka': { en: 'car', parts: [['imodoka', null, 'from Swahili motokaa, from English motor car']] },
  'ikawa': { en: 'coffee', parts: [['ikawa', null, 'from Swahili kahawa, from Arabic qahwa']], note: 'The same Arabic word gave English coffee. Coffee is Burundi\'s biggest export.' },
  'umukate': { en: 'bread', parts: [['umukate', null, 'from Swahili mkate']], note: 'The old Kirundi word umutsima means a thick porridge, and some still use it for bread.' },
  'iduka': { en: 'a shop', parts: [['iduka', null, 'from Swahili duka']] },
  'icayi': { en: 'tea', parts: [['icayi', null, 'from Swahili chai, from Chinese cha']], note: 'Tea is called cha, chai or tea all over the world, and every one of those names comes from Chinese.' },
  'abavyeyi': { en: 'parents', parts: [['aba-', null, 'people'], ['vyey', null, 'who gave birth (kuvyara)']], note: 'The ones who gave birth. One parent: umuvyeyi.' },
  'ndanezerewe': { en: "I'm happy; pleased to meet you", parts: [['n-', null, 'I'], ['-ra-', null, 'am'], ['nezerewe', null, 'made glad (kunezerwa)']] },
  'mirongwibiri': { en: 'twenty', parts: [['mirongo', null, 'tens'], ['ibiri', null, 'two']], note: 'Two tens. Thirty is mirongwitatu, three tens; fifty is mirongwitanu.' },
  'ibitaro': { en: 'hospital', parts: [['ibi-', null, 'things, a place of'], ['taro', null, 'staying over (gutara)']] },
};

// Families of words that share a start (or an ending): once you know the piece, you can guess the word.
window.ROOTS = [
  { root: 'umu- / aba-', en: 'one person / people', note: 'Umu- before a vowel is umw-: umwana. Aba- before a vowel is ab-: abana.', words: [['umuntu', null, 'a person'], ['abantu', null, 'people'], ['umwana', null, 'a child'], ['abana', null, 'children'], ['umugabo', null, 'a man'], ['abagabo', null, 'men']] },
  { root: 'iki- / ibi-', en: 'a thing / things', note: 'Before a vowel: ic- and ivy-. Before c, f, h, k, p, s or t the k turns to g: igitabo, not ikitabo.', words: [['ikintu', null, 'a thing'], ['ibintu', null, 'things'], ['igitoke', null, 'a cooking banana'], ['ibitoke', null, 'cooking bananas'], ['igihugu', null, 'a country'], ['icumba', null, 'a room']] },
  { root: 'ama-', en: 'many, a mass of', note: 'Liquids and things that come in a mass take ama- even when there is only one word: amazi water, amata milk.', words: [['amazi', null, 'water'], ['amata', null, 'milk'], ['amagi', null, 'eggs'], ['amafaranga', null, 'money, francs'], ['amahoro', null, 'peace']] },
  { root: 'ubu-', en: 'a country, an idea', words: [['Uburundi', null, 'Burundi'], ['ubwoba', null, 'fear'], ['uburiri', null, 'a bed'], ['ubugari', null, 'stiff cassava dough']] },
  { root: 'umunya-', en: 'a person of', words: [['umunyamerika', null, 'an American'], ['umunyeshure', null, 'a student'], ['umunyakazi', null, 'a worker']] },
  { root: 'ku- / gu-', en: 'to (a verb)', note: 'Ku- becomes gu- before c, f, h, k, p, s or t, and kw- before a vowel.', words: [['kurya', null, 'to eat'], ['kunywa', null, 'to drink'], ['kugenda', null, 'to go'], ['gukora', null, 'to work'], ['gusoma', null, 'to read'], ['kwiga', null, 'to learn']] },
  { root: 'si- / nti-', en: 'not', note: 'Si- for I, nti- for everyone else: sinzi, I don\'t know; ntazi, he doesn\'t know.', words: [['sinzi', null, "I don't know"], ['sinumva', null, "I don't understand"], ['simfise', null, "I don't have"], ['sinshaka', null, "I don't want"]] },
  { root: '-zo-', en: 'will (the future)', words: [['nzoza', null, 'I will come'], ['tuzobonana', null, 'we will see each other'], ['nzoguhamagara', null, 'I will call you'], ['uzogaruka', null, 'you will come back']] },
  { root: 'ku wa …', en: 'the … day', note: 'The days are counted from Monday. Only Sunday has a name.', words: [['ku wa mbere', null, 'Monday: the first'], ['ku wa kabiri', null, 'Tuesday: the second'], ['ku wa gatatu', null, 'Wednesday: the third'], ['ku wa kane', null, 'Thursday: the fourth'], ['ku wa gatanu', null, 'Friday: the fifth']] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0].replace(/^-|-$/g, ''));
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
