/** Quiet mode: no sound effects or music, and the noisy sections are tucked away. */
const KEY = 'aw-quiet';

export function getQuiet() {
  try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
}

export function saveQuiet(on) {
  try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* private mode */ }
}
