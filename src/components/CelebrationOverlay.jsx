import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ArthurBear from './ArthurBear';
import Sprite from './theatre/Sprite';
import { playCelebrate } from '../hooks/useSound';
import { isSpeaking, sayLabel } from '../hooks/useNarration';
import { awardSticker } from '../lib/stickers';

// The player is a big download, and only needed once something is worth celebrating
const LottieEffect = lazy(() => import('./animations/LottieEffect'));

let goldStars = null;
function useGoldStars() {
  const [data, setData] = useState(goldStars);
  useEffect(() => {
    if (goldStars) return;
    fetch(`${import.meta.env.BASE_URL}assets/animations/gold-stars-celebration.json`)
      .then(r => r.json())
      .then(json => { goldStars = json; setData(json); })
      .catch(() => {}); // the confetti alone is still a party
  }, []);
  return data;
}

const MESSAGES = ['Well done!', 'Amazing!', 'Hooray!', 'Brilliant!', 'Yay!'];
const COLORS = ['#facc15', '#38bdf8', '#ec4899', '#22c55e'];

function Celebration({ message, colors, sticker, onDismiss }) {
  const stars = useGoldStars();
  const confetti = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    color: colors[i % colors.length],
    left: Math.random() * 100,
    delay: Math.random() * 1.5,
    duration: 2 + Math.random() * 1.5,
    size: 8 + Math.random() * 10,
    rotation: Math.random() * 360,
  })), [colors]);

  return createPortal(
    <div className="fixed inset-0 z-[185] flex flex-col items-center justify-center" onClick={onDismiss}>
      <div className="absolute inset-0 animate-fade-in"
           style={{ background: 'radial-gradient(circle at 50% 45%, rgba(255,214,120,0.75), rgba(70,34,110,0.72) 75%)' }} />

      <Suspense fallback={null}>
        {stars && <LottieEffect animationData={stars} className="absolute inset-0 pointer-events-none" speed={1.2} />}
      </Suspense>

      {confetti.map((c, i) => (
        <div key={i} className="absolute top-0 animate-confetti-fall"
             style={{ left: `${c.left}%`, animationDelay: `${c.delay}s`, animationDuration: `${c.duration}s` }}>
          <div style={{ width: c.size, height: c.size * 1.6, backgroundColor: c.color, borderRadius: 3, transform: `rotate(${c.rotation}deg)` }} />
        </div>
      ))}

      <h1 className="relative z-10 text-[clamp(44px,9vmin,84px)] font-heading text-white animate-celebration-text mb-6 text-center px-6"
          style={{ textShadow: '0 5px 0 #c2620f, 0 10px 26px rgba(43,22,80,0.5)' }}>
        {message}
      </h1>

      <div className="relative z-10 flex items-end justify-center gap-6">
        <div className="animate-peek-in"><div className="animate-dance"><ArthurBear expression="excited" size={190} mode="full" /></div></div>
        {sticker && (
          <div className="animate-bounce-in" style={{ animationDelay: '0.7s', animationFillMode: 'backwards' }}>
            <div className="w-48 h-48 rounded-[36px] border-[10px] border-white p-3 shadow-aw-lg rotate-6" style={{ background: sticker.bg }}>
              <Sprite sprite={{ actor: sticker.id, mood: sticker.mood, pose: sticker.pose }} />
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/**
 * Full-screen celebration with stars, confetti and a dancing Arthur. Finishing
 * something also wins the next friend for the sticker book.
 *
 * Usage:
 *   const { celebrate, CelebrationLayer } = useCelebration();
 *   celebrate({ message: 'Well done!', colors: ['#facc15', '#38bdf8'] });
 *   return <><CelebrationLayer /><game /></>;
 */
export function useCelebration() {
  const [active, setActive] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const dismiss = useCallback(() => setActive(null), []);

  const celebrate = useCallback(({
    message = MESSAGES[Math.floor(Math.random() * MESSAGES.length)],
    colors = COLORS,
    duration = 3500,
  } = {}) => {
    const sticker = awardSticker();
    playCelebrate();
    // Arthur can't read the message, so say it, unless something is already talking
    if (!isSpeaking()) {
      const words = message.replace(/[^\p{L}\p{N}\s'’!?.,&-]/gu, '').trim() || 'Well done!';
      sayLabel(sticker ? `${words} You found a new friend: ${sticker.name}!` : words);
    }
    setActive({ message, colors, sticker });
    clearTimeout(timer.current);
    timer.current = setTimeout(dismiss, sticker ? duration + 1500 : duration);
  }, [dismiss]);

  const CelebrationLayer = useCallback(
    () => (active ? <Celebration {...active} onDismiss={dismiss} /> : null),
    [active, dismiss],
  );

  return { celebrate, CelebrationLayer };
}
