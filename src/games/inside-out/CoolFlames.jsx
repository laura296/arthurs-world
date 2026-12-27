import { useState } from 'react';
import { Anger } from './Characters';
import { playSteamHiss } from './insideOutSounds';
import { playPop } from '../../hooks/useSound';

function Flame() {
  return (
    <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-lg">
      <path d="M50 4 C58 28 88 44 88 78 C88 102 70 116 50 116 C30 116 12 102 12 78 C12 58 26 50 30 32 C38 38 42 44 42 52 C50 40 52 22 50 4Z" fill="#ff8a2a" />
      <path d="M52 46 C58 62 72 68 72 86 C72 100 62 108 50 108 C38 108 28 100 28 86 C28 74 38 70 40 60 C46 64 50 58 52 46Z" fill="#ffd34d" />
      <circle cx="41" cy="86" r="4" fill="#7a3410" /><circle cx="59" cy="86" r="4" fill="#7a3410" />
      <path d="M43 94 Q50 100 57 94" stroke="#7a3410" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Snowflake() {
  return (
    <svg viewBox="-50 -50 100 100" className="w-full h-full">
      {[0, 60, 120].map(a => (
        <g key={a} transform={`rotate(${a})`} stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none">
          <path d="M0 -40V40M-11 -31L0 -20L11 -31M-11 31L0 20L11 31" />
        </g>
      ))}
    </svg>
  );
}

/** Tap the little fires around Anger. Each turns to snow, and Anger calms down. */
export default function CoolFlames({ count, onHit, onDone }) {
  const [out, setOut] = useState([]);
  const calm = out.length / count;

  const tap = (i, e) => {
    if (out.includes(i)) return;
    playPop();
    playSteamHiss();
    onHit(e, '#7dd3fc');
    const next = [...out, i];
    setOut(next);
    if (next.length === count) setTimeout(onDone, 1100);
  };

  return (
    <div className="relative h-full max-w-[42rem] mx-auto">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={calm === 1 ? 'animate-dance' : 'animate-io-breathe'}>
          <Anger size={165} expression={calm > 0.6 ? 'cool' : 'angry'} flameOn={calm < 0.6} />
        </div>
      </div>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 - Math.PI / 2;
        const cold = out.includes(i);
        return (
          <button key={i} aria-label="Fire" onPointerDown={(e) => tap(i, e)}
            className="absolute w-28 h-32 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}>
            <span className={`block w-full h-full ${cold ? 'animate-bounce-in' : 'animate-float'}`} style={{ animationDelay: cold ? '0s' : `${-i * 0.4}s` }}>
              {cold ? <Snowflake /> : <Flame />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
