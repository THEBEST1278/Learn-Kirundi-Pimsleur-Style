// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Kirundi, pronunciation, meaning]   (pronunciation: null, made from the spelling at the end of this file)
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['amahoro! amakuru?', null, 'Hello! How are you?'],
    ['bwakeye! umeze gute?', null, 'Good morning! How are you?'],
    ['ni meza, nawe?', null, "I'm fine, and you?"],
    ['murakoze cane, gira amahoro', null, 'Thank you very much, goodbye.'],
  ] },
  { unit: 'getting-by', items: [
    ['sinzi, mbabarira', null, "I don't know, sorry."],
    ['ndumva ikirundi buhoro buhoro', null, 'I understand Kirundi a little.'],
    ['uravuga ikirundi?', null, 'Do you speak Kirundi?'],
    ['oya, sinumva icongereza', null, "No, I don't understand English."],
  ] },
  { unit: 'numbers', items: [
    ['mfise imyaka mirongwibiri', null, "I'm twenty."],
    ['ufise imyaka icumi?', null, 'Are you ten?'],
    ['abana batatu', null, 'Three children.'],
    ['cumi na kabiri', null, 'Twelve.'],
  ] },
  { unit: 'money', items: [
    ['ni amafaranga ibihumbi bitatu', null, "It's three thousand francs."],
    ['ni amafaranga ijana', null, "It's a hundred francs."],
    ['simfise amafaranga menshi', null, "I don't have much money."],
    ['ibihumbi bitanu? birahenze!', null, 'Five thousand? That\'s expensive!'],
  ] },
  { unit: 'want-have-can', items: [
    ['ndashaka umukate', null, 'I want bread.'],
    ['ufise amazi?', null, 'Do you have water?'],
    ['oya, sinshaka amazi', null, "No, I don't want water."],
    ['ndashobora kugufasha ejo', null, 'I can help you tomorrow.'],
  ] },
  { unit: 'question-words', items: [
    ['Eric, uri he ubu?', null, 'Eric, where are you now?'],
    ['ugiye he uyu musi?', null, 'Where are you going today?'],
    ['ni nde ufise amafaranga?', null, 'Who has the money?'],
    ['uzoza ryari? ejo?', null, 'When will you come? Tomorrow?'],
  ] },
  { unit: 'food', items: [
    ['ndashaka icayi n\'umukate', null, 'I want tea and bread.'],
    ['ndashonje, ndashaka umuceri', null, "I'm hungry, I want rice."],
    ['sindya ifi', null, "I don't eat fish."],
    ['ibiharage biraryoshe', null, 'The beans are delicious.'],
  ] },
  { unit: 'market', items: [
    ['ndashaka kugura amagi', null, 'I want to buy eggs.'],
    ['ndashaka kugura imbuto', null, 'I want to buy fruit.'],
    ['ufise isukari?', null, 'Do you have sugar?'],
    ['ngiye ku isoko kugura imboga', null, "I'm going to the market to buy vegetables."],
  ] },
  { unit: 'places', items: [
    ['ishure riri he?', null, 'Where is the school?'],
    ['ishure riri hafi', null, 'The school is near.'],
    ['urusengero ruri kure?', null, 'Is the church far?'],
    ['ndi mu nzu yanje', null, "I'm in my house."],
  ] },
  { unit: 'transport', items: [
    ['ngiye i Gitega n\'imodoka', null, "I'm going to Gitega by car."],
    ['hagarara hariya', null, 'Stop over there.'],
    ['tugende ku isoko', null, "Let's go to the market."],
    ['genda n\'ingoga!', null, 'Go quickly!'],
  ] },
  { unit: 'about-you', items: [
    ['ntuye i Gitega', null, 'I live in Gitega.'],
    ['nkomoka mu Burundi', null, "I'm from Burundi."],
    ['uri umunyamerika?', null, 'Are you American?'],
    ['oya, sindi umurundi', null, "No, I'm not Burundian."],
  ] },
  { unit: 'family', items: [
    ['mfise abana batatu', null, 'I have three children.'],
    ['umukobwa wanje ari i Bujumbura', null, 'My daughter is in Bujumbura.'],
    ['abavyeyi banje bari i muhira', null, 'My parents are at home.'],
    ['mukuru wanje ni umwigisha', null, 'My older sibling is a teacher.'],
  ] },
  { unit: 'days', items: [
    ['nzoza ku wa gatatu', null, "I'll come on Wednesday."],
    ['tuzobonana ku wa gatanu', null, 'See you on Friday.'],
    ["ku w'iyinga ngiye mu rusengero", null, "On Sunday I'm going to church."],
    ['uyu musi ni ku wa kane', null, "Today is Thursday."],
  ] },
  { unit: 'telling-time', items: [
    ['nzoza isaha zitatu', null, "I'll come at nine."],
    ["ni isaha sita n'igice", null, "It's half past twelve."],
    ['nzoza mu gitondo', null, "I'll come in the morning."],
    ['nzoza ku mugoroba', null, "I'll come in the evening."],
  ] },
  { unit: 'weather', items: [
    ['uyu musi harashushe', null, "Today it's hot."],
    ['uyu musi hari imbeho', null, "Today it's cold."],
    ['imvura iraguye cane', null, "It's raining a lot."],
    ['hari izuba ryiza', null, "There's beautiful sunshine."],
  ] },
  { unit: 'feelings', items: [
    ['ndarushe, ariko ndanezerewe', null, "I'm tired, but I'm happy."],
    ['ndakumbuye abana banje', null, 'I miss my children.'],
    ['urarushe?', null, 'Are you tired?'],
    ['ntugire ubwoba, ndi hano', null, "Don't worry, I'm here."],
  ] },
  { unit: 'health', items: [
    ['umwana wanje ararwaye', null, 'My child is sick.'],
    ['ndakeneye umuti', null, 'I need medicine.'],
    ['umuganga ari he?', null, 'Where is the doctor?'],
    ['ubu ndakomeye', null, "Now I'm well."],
  ] },
  { unit: 'phone', items: [
    ['nzoguhamagara ejo', null, "I'll call you tomorrow."],
    ['umpamagare ku mugoroba', null, 'Call me in the evening.'],
    ['ni jewe, ndaje', null, "It's me, I'm coming."],
    ['sinkwumva neza', null, "I can't hear you well."],
  ] },
  { unit: 'faith', items: [
    ['Imana iragukunda cane', null, 'God loves you very much.'],
    ['ndasenga mu gitondo', null, 'I pray in the morning.'],
    ['Imana iguhezagire, mugenzi wanje', null, 'God bless you, my friend.'],
    ['Yesu ni mwiza', null, 'Jesus is good.'],
  ] },
  { unit: 'reactions', items: [
    ['ni vyiza cane, mugenzi wanje!', null, 'Very good, my friend!'],
    ['oya, si vyo', null, "No, that's not right."],
    ['ego, ni ukuri', null, "Yes, it's true."],
    ['ndabizi, urakoze', null, 'I know, thank you.'],
  ] },
  { unit: 'home', items: [
    ['ngwino, icara hano', null, 'Come, sit here.'],
    ['injira mu nzu', null, 'Come into the house.'],
    ['ndakuzanira icayi', null, "I'll bring you tea."],
    ['ijoro ryiza, ngiye kuryama', null, "Good night, I'm going to sleep."],
  ] },
  { unit: 'country', items: [
    ['Uburundi ni igihugu ciza', null, 'Burundi is a beautiful country.'],
    ['ndashaka kubona ikiyaga', null, 'I want to see the lake.'],
    ['abarundi bavuga ikirundi', null, 'Burundians speak Kirundi.'],
    ['ndakunda ingoma', null, 'I like the drums.'],
  ] },
  { unit: 'describing', items: [
    ['umwana muremure', null, 'A tall child.'],
    ['inzu yanje ni ntoya', null, 'My house is small.'],
    ['imodoka yawe ni nini', null, 'Your car is big.'],
    ['abantu benshi bari hano', null, 'Many people are here.'],
  ] },
  { unit: 'work', items: [
    ['ngiye kw\'ishure', null, "I'm going to school."],
    ['umugenzi wanje ni umwigisha', null, 'My friend is a teacher.'],
    ['nkora mu murima', null, 'I work in the field.'],
    ['uyu musi mfise akazi kenshi', null, 'Today I have a lot of work.'],
  ] },
  { unit: 'past-1', items: [
    ['nariye umuceri', null, 'I ate rice.'],
    ['nanyoye ikawa', null, 'I drank coffee.'],
    ['naguze amagi', null, 'I bought eggs.'],
    ['sinabonye umugenzi wanje', null, "I didn't see my friend."],
  ] },
  { unit: 'past-2', items: [
    ['nagiye i Bujumbura', null, 'I went to Bujumbura.'],
    ['twagiye ku isoko hamwe', null, 'We went to the market together.'],
    ['nashitse uyu musi', null, 'I arrived today.'],
    ['ejo nagumye mu nzu', null, 'Yesterday I stayed in the house.'],
  ] },
  { unit: 'future', items: [
    ['nzoja i Gitega ejo', null, "I'll go to Gitega tomorrow."],
    ['nzogaruka ku wa mbere', null, "I'll come back on Monday."],
    ['tuzokora hamwe', null, "We'll work together."],
    ['sinzoza ejo', null, "I won't come tomorrow."],
  ] },
  { unit: 'infinitives', items: [
    ['ndashaka kuryama', null, 'I want to sleep.'],
    ['ndakunda kwiga', null, 'I like to learn.'],
    ['nkwiye gukora uyu musi', null, 'I have to work today.'],
    ['sinshobora kuza ejo', null, "I can't come tomorrow."],
  ] },
  { unit: 'connectors', items: [
    ['ndashaka icayi, ariko simfise isukari', null, "I want tea, but I don't have sugar."],
    ['sinzoza kuko mfise akazi', null, "I won't come because I have work."],
    ['amazi canke amata?', null, 'Water or milk?'],
    ['nanje ndarushe', null, "I'm tired too."],
  ] },
  { unit: 'story', items: [
    ['ejo nagiye ku kiyaga', null, 'Yesterday I went to the lake.'],
    ['maze nabonye ingoma', null, 'Then I saw the drums.'],
    ['twariye ifi hamwe', null, 'We ate fish together.'],
    ['kera nari umunyeshure', null, 'Long ago I was a student.'],
  ] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const s of set.items) if (!s[1]) s[1] = window.LANG.romanize(s[0]);
