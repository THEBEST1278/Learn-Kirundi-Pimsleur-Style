// Kirundi is a tone language, but its spelling does not mark tones, and the machine voice does not
// say them reliably, so the engine's tone tools (from the Thai course) stay switched off: check() never
// finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that differ in
// one sound an English ear easily misses, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[Kirundi, pronunciation, meaning], ...] }   (pronunciation made from the spelling)
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const SOUNDS = [
    { key: 'ny-1', kind: 'ny', title: 'n or ny', words: [W('inama', 'advice; a meeting'), W('inyama', 'meat')] },
    { key: 'ny-2', kind: 'ny', title: 'n or ny', words: [W('umuntu', 'a person'), W('umunyu', 'salt')] },
    { key: 'v-1', kind: 'vowel', title: 'one vowel apart', words: [W('inzira', 'path, road'), W('inzara', 'hunger')] },
    { key: 'v-2', kind: 'vowel', title: 'one sound apart', words: [W('umwana', 'a child'), W('umwami', 'a king')] },
    { key: 'v-3', kind: 'vowel', title: 'one sound apart', words: [W('amata', 'milk'), W('amazi', 'water')] },
    { key: 'num-1', kind: 'numbers', title: 'five or six', words: [W('gatanu', 'five'), W('gatandatu', 'six')] },
    { key: 'num-2', kind: 'numbers', title: 'nine or ten', words: [W('icenda', 'nine'), W('icumi', 'ten')] },
    { key: 'num-3', kind: 'numbers', title: 'two or four', words: [W('kabiri', 'two'), W('kane', 'four')] },
  ];
  const KINDS = { ny: 'n or ny', vowel: 'Look-alike words', numbers: 'Numbers that sound alike' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
