const INSIDE_OUT_GAMES = ['control-panel-meltdown', 'anger-cool-down', 'alarm-avalanche', 'chain-reaction-crisis'];

/** The screen one level up from `pathname` in the app's hierarchy. */
export function parentPath(pathname) {
  const parts = pathname.split('/').filter(Boolean); // games, mode, section, game…
  if (parts.length <= 3) return '/';
  const [root, mode, section, game] = parts;
  if (INSIDE_OUT_GAMES.includes(game)) return `/${root}/${mode}/${section}/inside-out-hub`;
  return `/${root}/${mode}/${section}`;
}
