/**
 * One shared AudioContext for the whole app.
 *
 * iPad Safari only allows a handful of contexts, starts them suspended until a
 * touch, and parks them in a non-standard 'interrupted' state after a phone
 * call, Siri or an app switch. Handling all of that in one place is what keeps
 * sound working for a whole play session.
 */
let ctx = null;

export function getAudioCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state !== 'running' && ctx.state !== 'closed') ctx.resume().catch(() => {});
  return ctx;
}

/** True when Quiet mode is on (set by MuteByMode in App.jsx). */
export function isMuted() {
  return !!window.__arthurMuted;
}

/** Call once at start-up: wakes audio on touch, and rests it in the background. */
export function installAudioUnlock() {
  const wake = () => { if (!ctx || ctx.state !== 'running') getAudioCtx(); };
  window.addEventListener('pointerdown', wake, { passive: true, capture: true });
  window.addEventListener('touchend', wake, { passive: true, capture: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      ctx?.suspend().catch(() => {});
      window.speechSynthesis?.cancel();
    } else if (ctx) {
      getAudioCtx();
    }
  });
}
