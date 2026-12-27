import { useState } from 'react';
import BackButton from '../components/BackButton';
import Sprite from '../components/theatre/Sprite';
import Stage from '../components/theatre/Stage';
import { sayLabel } from '../hooks/useNarration';
import { playBoing, playPop } from '../hooks/useSound';
import { STICKERS, getStickers } from '../lib/stickers';

/** Every friend won so far. Tap one to hear its name; the rest wait as shadows. */
export default function StickerBook() {
  const [have] = useState(getStickers);
  const [tapped, setTapped] = useState({ id: null, n: 0 });

  const tap = (s) => {
    const won = have.includes(s.id);
    if (won) playBoing(); else playPop();
    sayLabel(won ? s.name : 'Who could it be?');
    setTapped(t => ({ id: s.id, n: t.n + 1 }));
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute inset-0 aw-still"><Stage place="meadow" /></div>
      <BackButton />
      <div className="relative h-full overflow-y-auto no-scrollbar px-6 pb-10" style={{ paddingTop: 'max(112px, calc(env(safe-area-inset-top) + 98px))' }}>
        <div className="mx-auto max-w-5xl rounded-[44px] bg-[#fffaf0]/90 border-[8px] border-white shadow-aw-lg p-6
                        grid grid-cols-3 sm:grid-cols-4 landscape:grid-cols-6 gap-5">
          {STICKERS.map(s => {
            const won = have.includes(s.id);
            const active = tapped.id === s.id;
            return (
              <button key={s.id} onClick={() => tap(s)} aria-label={won ? s.name : 'A friend to find'}
                className={`aspect-square rounded-[28px] p-2.5 border-[6px] ${won ? 'border-white shadow-aw-lg' : 'border-dashed border-amber-200'}`}
                style={{ background: won ? s.bg : '#fbefd8' }}>
                <span key={active ? tapped.n : 0}
                  className={`block w-full h-full ${active ? (won ? 'animate-hop-bounce' : 'animate-wiggle') : 'aw-still'}`}
                  style={won ? undefined : { filter: 'brightness(0)', opacity: 0.13 }}>
                  <Sprite sprite={{ actor: s.id, mood: s.mood, pose: s.pose }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
