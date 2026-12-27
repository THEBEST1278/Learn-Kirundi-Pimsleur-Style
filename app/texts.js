// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Kirundi, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "places", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["harugurutse", null, "Open"],
    ["harugaye uyu musi", null, "Closed today"],
    ["aho gusohokera", null, "Exit"],
    ["akazu ka surwumwe", null, "Toilet"],
    ["iduka ry'imiti", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ana introduces herself", kind: "An introduction", lines: [
    ["amahoro! nitwa Ana.", null, "Hello! My name is Ana."],
    ["ntuye i Bujumbura.", null, "I live in Bujumbura."],
    ["mfise imyaka mirongwitatu, kandi ndi umwigisha.", null, "I'm thirty, and I'm a teacher."],
    ["ndubatse, kandi mfise abana babiri.", null, "I'm married and I have two children."],
    ["ndakunda umuziki.", null, "I like music."],
  ], questions: [
    ["How old is Ana?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["amahoro! mbabarira, natevye.", null, "Hi! Sorry, I'm late."],
    ["imvura iraguye cane.", null, "It's raining a lot."],
    ["ndi mu bisi.", null, "I'm on the bus."],
    ["nzoshika muri kafe mu minota icumi.", null, "I'll be at the café in ten minutes."],
    ["ndashonje cane! turabonana!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["genda ku isoko, ndakwinginze.", null, "Please go to the market."],
    ["dukeneye umukate, amata n'amagi.", null, "We need bread, milk and eggs."],
    ["n'ikilo c'amatomati.", null, "And a kilo of tomatoes."],
    ["ntugure ifi: irahenze cane.", null, "Don't buy fish: it's too expensive."],
    ["urakoze! turabonana ku mugoroba.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Gitega", kind: "A message", lines: [
    ["amahoro! ubu ndi i Gitega.", null, "Hi! I'm in Gitega now."],
    ["ni ubwa mbere ndi hano, kandi ni heza cane.", null, "This is my first time here, and it's very beautiful."],
    ["ejo nagiye mu iratiro.", null, "Yesterday I went to the museum."],
    ["ibifungurwa biraryoshe cane, kandi ntibihenze.", null, "The food is very good, and it's not expensive."],
    ["ejo imvura izogwa, rero nzoguma ku ihoteri.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["ndagukumbuye!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["amahoro, mwana wanje! umeze gute uyu musi?", null, "Hello, my dear! How are you today?"],
    ["mama avuga ko urwaye inyonko.", null, "Your mum says you have a fever."],
    ["nywa icayi, kandi uryame cane.", null, "Drink tea and sleep a lot."],
    ["ntuje ku kazi ejo.", null, "Don't go to work tomorrow."],
    ["ndagusengera.", null, "I'm praying for you."],
    ["ukire vuba! Imana iguhezagire!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["umusi umwe, Keza yagiye ku isoko.", null, "One day Keza went to the market."],
    ["bukwi na bukwi yavuze ati: \"agasakoshi kanje kari he?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["yari afise ubwoba bwinshi.", null, "She was very worried."],
    ["umugabo yavuze ati: \"aka ni agasakoshi kawe?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ego! urakoze!\" Keza yavuze.", null, "“Yes! Thank you!” said Keza."],
    ["mu nyuma yari anezerewe. \"Imana ishimwe!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Keza go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
