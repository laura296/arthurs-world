/** Inside Out: the friends, their colours, and the memory orbs Arthur has collected. */
import { Joy, Sadness, Anger, Fear, Disgust, Anxiety } from './Characters';

export const FRIENDS = {
  joy: { name: 'Joy', color: '#facc15', Char: Joy, happy: 'excited' },
  sadness: { name: 'Sadness', color: '#3b82f6', Char: Sadness, happy: 'neutral' },
  anger: { name: 'Anger', color: '#ef4444', Char: Anger, happy: 'cool' },
  fear: { name: 'Fear', color: '#8b5cf6', Char: Fear, happy: 'nervous' },
  disgust: { name: 'Disgust', color: '#22c55e', Char: Disgust, happy: 'unimpressed' },
  anxiety: { name: 'Anxiety', color: '#14b8a6', Char: Anxiety, happy: 'nervous' },
};

const KEY = 'inside-out-progress';

/** @returns {string[]} colours of the orbs collected so far, oldest first */
export function loadOrbs() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return (saved?.orbCollection || []).map(o => o.color).filter(Boolean);
  } catch { return []; }
}

export function addOrb(color) {
  try {
    const orbCollection = [...loadOrbs(), color].map(c => ({ color: c }));
    localStorage.setItem(KEY, JSON.stringify({ orbCollection }));
  } catch { /* private mode */ }
}
