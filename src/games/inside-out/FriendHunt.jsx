import { useMemo, useState } from 'react';
import { FRIENDS } from './insideOutData';
import { playBoing, playSparkle } from '../../hooks/useSound';
import { playConsoleBeep } from './insideOutSounds';

const HUNTABLE = ['joy', 'sadness', 'anger', 'fear', 'disgust'];
const shuffle = (a) => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(([, v]) => v);

/** Tap every `target` friend on the console. Tapping someone else just makes them wobble. */
export default function FriendHunt({ target, count, total, onHit, onDone }) {
  const tiles = useMemo(() => {
    const others = HUNTABLE.filter(id => id !== target);
    return shuffle([
      ...Array(count).fill(target),
      ...Array.from({ length: total - count }, (_, i) => others[i % others.length]),
    ]);
  }, [target, count, total]);
  const [found, setFound] = useState([]);
  const [wobble, setWobble] = useState(null);

  const tap = (i, e) => {
    if (found.includes(i)) return;
    if (tiles[i] !== target) {
      playBoing();
      setWobble(i);
      setTimeout(() => setWobble(null), 450);
      return;
    }
    playConsoleBeep();
    playSparkle();
    onHit(e, FRIENDS[target].color);
    const next = [...found, i];
    setFound(next);
    if (next.length === count) setTimeout(onDone, 700);
  };

  return (
    <div className={`h-full flex flex-wrap content-center justify-center gap-4 max-w-[34rem] mx-auto ${total > 6 ? 'landscape:max-w-[46rem]' : 'landscape:max-w-[30rem]'}`}>
      {tiles.map((id, i) => {
        const { Char, color, happy, name } = FRIENDS[id];
        const lit = found.includes(i);
        return (
          <button key={i} aria-label={name} onPointerDown={(e) => tap(i, e)}
            className={`w-36 h-36 landscape:w-32 landscape:h-32 rounded-[2.2rem] border-[6px] flex items-center justify-center overflow-hidden transition-all duration-200
                        ${lit ? 'scale-105' : 'active:scale-90'} ${wobble === i ? 'animate-wiggle' : ''}`}
            style={{
              borderColor: lit ? '#fff' : `${color}aa`,
              background: lit ? color : `linear-gradient(160deg, #fffdf6, ${color}55)`,
              boxShadow: lit ? `0 0 2rem ${color}` : `0 0.5rem 0 ${color}66, 0 0.9rem 1.4rem rgba(88,52,140,0.22)`,
            }}>
            <Char size={90} {...(lit ? { expression: happy } : {})} />
          </button>
        );
      })}
    </div>
  );
}
