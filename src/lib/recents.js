/** The last things played, so a favourite is always one tap away. */
const KEY = 'aw-recents';

export function getRecents() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch { return []; }
}

export function rememberGame(id) {
  try {
    localStorage.setItem(KEY, JSON.stringify([id, ...getRecents().filter(x => x !== id)].slice(0, 6)));
  } catch { /* private mode */ }
}
