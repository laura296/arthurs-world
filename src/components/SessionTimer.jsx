import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import ArthurBear from './ArthurBear';
import HoldButton from './HoldButton';
import { speakText } from '../hooks/useNarration';

/**
 * SessionTimer — parent-controlled screen time manager.
 *
 * Activation: Parent long-presses the Arthur Bear icon on ModePicker (3s).
 * A visual moon/sun arc shows remaining time (no numbers — pre-literate).
 * Wind-down: Arthur yawns, screen dims gently, then locks with a "Time to rest!" overlay.
 * The end time is saved, so closing and reopening the app does not reset it.
 */

const NIGHT_STARS = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 37 + 11) % 97, top: (i * 23 + 5) % 60, opacity: 0.35 + (i % 5) * 0.12, dur: 2 + (i % 4), delay: (i % 7) * 0.3,
}));

const TIMER_PRESETS = [10, 15, 20, 30, 45]; // minutes

/* ── Timer picker (parent-facing, appears on long-press) ── */
function TimerPicker({ onSelect, onClose }) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm"
         onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 shadow-2xl max-w-xs mx-4 animate-spring-in"
           onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-heading text-amber-800 text-center mb-1">
          ⏰ Play Timer
        </h3>
        <p className="text-sm text-amber-600/70 text-center mb-4">
          Arthur will say goodnight when time is up
        </p>
        <div className="grid grid-cols-3 gap-2">
          {TIMER_PRESETS.map(m => (
            <button key={m} onClick={() => onSelect(m)}
              className="bg-amber-50 hover:bg-amber-100 active:scale-95 rounded-2xl py-3 px-2
                         font-heading text-amber-800 text-lg transition-all border-2 border-amber-200">
              {m}m
            </button>
          ))}
          <button onClick={() => onSelect(0)}
            className="bg-gray-50 hover:bg-gray-100 active:scale-95 rounded-2xl py-3 px-2
                       font-heading text-gray-500 text-sm transition-all border-2 border-gray-200">
            Off
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Wind-down overlay (Arthur yawning) ── */
function WindDownOverlay({ phase, onDismiss }) {
  if (phase === 'none') return null;

  const isWarning = phase === 'warning';
  const isLocked = phase === 'locked';

  return (
    <div className={`fixed inset-0 z-[190] flex flex-col items-center justify-center transition-all duration-[2000ms]
                     ${isLocked ? 'bg-indigo-950/90' : 'bg-indigo-950/40'}`}
         style={{ pointerEvents: isLocked ? 'auto' : 'none' }}>
      {/* Dim gradient */}
      <div className="absolute inset-0 pointer-events-none transition-opacity duration-[3000ms]"
           style={{
             background: 'radial-gradient(ellipse at 50% 40%, rgba(99,102,241,0.15), rgba(15,23,42,0.9))',
             opacity: isLocked ? 1 : 0.4,
           }} />

      {/* Stars appear as it gets "darker" */}
      {isLocked && NIGHT_STARS.map((st, i) => (
        <div key={i} className="absolute w-1.5 h-1.5 bg-white rounded-full"
             style={{
               left: `${st.left}%`, top: `${st.top}%`, opacity: st.opacity,
               animation: `sparkle ${st.dur}s ease-in-out ${st.delay}s infinite`,
             }} />
      ))}

      <div className="relative z-10 flex flex-col items-center gap-4"
           style={{ animation: 'pop-in 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards' }}>
        <ArthurBear expression="sleepy" size={isLocked ? 140 : 100}
                    className="transition-all duration-1000" />

        {isWarning && (
          <p className="text-3xl font-heading text-white text-center drop-shadow-lg animate-pulse">
            🌙 Nearly bedtime...
          </p>
        )}

        {isLocked && (
          <>
            <p className="text-2xl font-heading text-indigo-100 text-center">
              🌙 Time to rest!
            </p>
            <p className="text-sm text-indigo-300/70 text-center">
              Arthur is sleepy now
            </p>
            {/* Grown-ups only: needs a 2-second hold, so little fingers can't skip bedtime */}
            <HoldButton onHold={onDismiss} ms={2000}
              className="mt-8 rounded-full px-6 py-4 text-sm font-body text-indigo-200/70 border border-indigo-300/20">
              Grown-ups: hold for 5 more minutes
            </HoldButton>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Compact timer indicator (top-right arc) ── */
function TimerIndicator({ progress }) {
  const remaining = 1 - progress; // 1 = full, 0 = done
  const urgency = remaining < 0.15;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] pointer-events-none">
      <div className="relative w-10 h-10">
        {/* Arc background */}
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          <circle cx="18" cy="18" r="15" fill="none" stroke="white" strokeOpacity="0.1"
                  strokeWidth="3" />
          <circle cx="18" cy="18" r="15" fill="none"
                  stroke={urgency ? '#f59e0b' : '#818cf8'}
                  strokeOpacity="0.6" strokeWidth="3"
                  strokeDasharray={`${remaining * 94.2} 94.2`}
                  strokeLinecap="round"
                  className="transition-all duration-1000" />
        </svg>
        {/* Moon/sun icon */}
        <span className="absolute inset-0 flex items-center justify-center text-sm">
          {remaining > 0.5 ? '☀️' : '🌙'}
        </span>
      </div>
    </div>
  );
}

/* ── Main export: SessionTimer provider ── */
const STORAGE_KEY = 'aw-session-timer';
const SessionTimerContext = createContext(null);

/** @returns {{ openPicker: Function }} */
export function useSessionTimer() {
  return useContext(SessionTimerContext);
}

function loadTimer() {
  try {
    const t = JSON.parse(localStorage.getItem(STORAGE_KEY));
    // A bedtime lock survives closing the app, but not the night
    return t && Date.now() - t.endsAt < 8 * 60 * 60 * 1000 ? t : null;
  } catch { return null; }
}

/**
 * Holds the timer. The once-a-second tick lives in SessionTimerUI below, so it
 * re-renders only the little sun/moon badge and never the game being played.
 */
export function SessionTimerProvider({ children }) {
  const [timer, setTimer] = useState(loadTimer); // { startedAt, endsAt } | null
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    try {
      if (timer) localStorage.setItem(STORAGE_KEY, JSON.stringify(timer));
      else localStorage.removeItem(STORAGE_KEY);
    } catch { /* private mode: the timer still works until the app closes */ }
  }, [timer]);

  const start = useCallback((minutes) => {
    const now = Date.now();
    setTimer(minutes > 0 ? { startedAt: now, endsAt: now + minutes * 60000 } : null);
    setShowPicker(false);
  }, []);

  const api = useMemo(() => ({ openPicker: () => setShowPicker(true) }), []);

  return (
    <SessionTimerContext.Provider value={api}>
      {children}
      {timer && <SessionTimerUI timer={timer} onExtend={() => start(5)} />}
      {showPicker && <TimerPicker onSelect={start} onClose={() => setShowPicker(false)} />}
    </SessionTimerContext.Provider>
  );
}

function SessionTimerUI({ timer, onExtend }) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [timer]);

  const left = timer.endsAt - now;
  const progress = Math.min(1, Math.max(0, 1 - left / (timer.endsAt - timer.startedAt)));
  const phase = left <= 0 ? 'locked' : left <= 60000 ? 'warning' : 'none';

  useEffect(() => {
    if (phase !== 'locked') return;
    // Stop whatever is playing behind the bedtime screen
    document.querySelectorAll('video, audio').forEach(m => m.pause());
    window.dispatchEvent(new Event('arthur:bedtime'));
    speakText('Time to rest now. Night night!');
  }, [phase]);

  return (
    <>
      {phase !== 'locked' && <TimerIndicator progress={progress} />}
      <WindDownOverlay phase={phase} onDismiss={onExtend} />
    </>
  );
}
