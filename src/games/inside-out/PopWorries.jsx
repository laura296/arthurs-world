import { useState } from 'react';
import { WorryBubble } from './Characters';
import { FRIENDS } from './insideOutData';
import { playAlarmChime } from './insideOutSounds';
import { playPop } from '../../hooks/useSound';

const COLORS = Object.values(FRIENDS).map(f => f.color);
let nextId = 0;
const makeBubble = (lane, early) => ({
  id: nextId++,
  lane,
  left: 10 + lane * 20 + Math.random() * 6 - 3,
  size: 108 + Math.random() * 34,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  seconds: 9 + Math.random() * 4,
  delay: early ? -Math.random() * 6 - 1 : 0,
});

/** Worries float up like bubbles; pop `count` of them. Any that drift away simply come back. */
export default function PopWorries({ count, onHit, onDone }) {
  const [bubbles, setBubbles] = useState(() => [0, 1, 2, 3, 4].map(l => makeBubble(l, true)));
  const [popped, setPopped] = useState(0);

  const replace = (b) => setBubbles(prev => prev.map(x => (x.id === b.id ? makeBubble(b.lane) : x)));

  const pop = (b, e) => {
    if (popped >= count) return;
    playPop();
    playAlarmChime();
    onHit(e, b.color);
    replace(b);
    setPopped(popped + 1);
    if (popped + 1 === count) setTimeout(onDone, 700);
  };

  return (
    <div className="fixed inset-0 overflow-hidden">
      {popped < count && bubbles.map(b => (
        <div key={b.id} className="absolute top-full -translate-x-1/2"
             style={{ left: `${b.left}%`, animation: `worry-rise ${b.seconds}s linear ${b.delay}s both` }}
             onAnimationEnd={(e) => e.animationName === 'worry-rise' && replace(b)}>
          <WorryBubble color={b.color} size={b.size} onPop={(e) => pop(b, e)} />
        </div>
      ))}
    </div>
  );
}
