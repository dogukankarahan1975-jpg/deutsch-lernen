// ctx.js – gemeinsamer Zustand der App (Inhalte, Wörterbuch, Navigation).
export const ctx = {
  dict: null, // Dictionary
  content: {}, // units, placement, dialogues, texts, writing
  unitsById: new Map(),
  test: false, // Testmodus (?test=1): markiert richtige Antworten im DOM
  go: (hash) => { location.hash = hash; },
};
