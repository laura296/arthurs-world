/**
 * Arthur's sticker book: a new friend moves in each time something is finished.
 * Kept in localStorage; no scores, nothing can be lost.
 */
const KEY = 'aw-stickers';
const COOLDOWN = 45_000; // several little celebrations in one game still give one sticker

/** `sprite` is drawn by the theatre; `name` is spoken when tapped. */
export const STICKERS = [
  { id: 'lion', name: 'Lion', mood: 'joy', pose: 'up', bg: '#ffd98a' },
  { id: 'bunny', name: 'Bunny', mood: 'happy', pose: 'wave', bg: '#ffc7dc' },
  { id: 'fox', name: 'Fox', mood: 'cheeky', pose: 'wave', bg: '#bfe8c0' },
  { id: 'owl', name: 'Owl', mood: 'wow', pose: 'up', bg: '#c5c8ff' },
  { id: 'tortoise', name: 'Tortoise', mood: 'joy', pose: 'up', bg: '#ffe9a0' },
  { id: 'piglet', name: 'Piglet', mood: 'happy', pose: 'wave', bg: '#c4ecff' },
  { id: 'monsterYellow', name: 'Happy monster', mood: 'joy', pose: 'up', bg: '#ffd0b8' },
  { id: 'croc', name: 'Crocodile', mood: 'cheeky', pose: 'up', bg: '#b6ecf0' },
  { id: 'bear', name: 'Bear', mood: 'happy', pose: 'hold', bg: '#d9f2b4' },
  { id: 'fairy', name: 'Fairy', mood: 'joy', pose: 'wave', bg: '#e0ccff' },
  { id: 'kitten', name: 'Kitten', mood: 'happy', pose: 'wave', bg: '#ffe0a8' },
  { id: 'hedgehog', name: 'Hedgehog', mood: 'joy', pose: 'hold', bg: '#cbeecb' },
  { id: 'tiger', name: 'Tiger', mood: 'joy', pose: 'up', bg: '#bfe0ff' },
  { id: 'peter', name: 'Peter Pan', mood: 'cheeky', pose: 'up', bg: '#ffd9e6' },
  { id: 'puppy', name: 'Puppy', mood: 'joy', pose: 'down', bg: '#ffeab0' },
  { id: 'deer', name: 'Little deer', mood: 'happy', pose: 'down', bg: '#cdebd0' },
  { id: 'duck', name: 'Duck', mood: 'cheeky', pose: 'up', bg: '#c9e6ff' },
  { id: 'cinderellaBall', name: 'Cinderella', mood: 'joy', pose: 'wave', bg: '#ffd3ea' },
  { id: 'monsterPink', name: 'Love monster', mood: 'joy', pose: 'hold', bg: '#fff0b8' },
  { id: 'sheep', name: 'Sheep', mood: 'happy', pose: 'down', bg: '#bde9c4' },
  { id: 'hook', name: 'Captain Hook', mood: 'cheeky', pose: 'wave', bg: '#bfe3f5' },
  { id: 'dwarf7', name: 'Little dwarf', mood: 'joy', pose: 'up', bg: '#e6d4ff' },
  { id: 'grasshopper', name: 'Grasshopper', mood: 'joy', pose: 'up', bg: '#ffe3b0' },
  { id: 'monsterRainbow', name: 'Rainbow monster', mood: 'joy', pose: 'up', bg: '#d5ecff' },
];

let lastAward = 0;

/** @returns {string[]} ids of the friends collected so far, oldest first */
export function getStickers() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved.filter(id => STICKERS.some(s => s.id === id)) : [];
  } catch { return []; }
}

/** @returns {object|null} the new sticker, or null when it's too soon or the book is full */
export function awardSticker() {
  if (Date.now() - lastAward < COOLDOWN) return null;
  const have = getStickers();
  const next = STICKERS.find(s => !have.includes(s.id));
  if (!next) return null;
  lastAward = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify([...have, next.id])); } catch { /* private mode */ }
  return next;
}
