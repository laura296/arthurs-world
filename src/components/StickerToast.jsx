import { useEffect, useState } from 'react';
import Sprite from './theatre/Sprite';
import { sayLabel } from '../hooks/useNarration';

/** Shows a newly won sticker popping up over whatever win screen a game has. */
export default function StickerToast() {
  const [sticker, setSticker] = useState(null);

  useEffect(() => {
    let timer;
    const show = (e) => {
      setSticker(e.detail);
      sayLabel(`You found a new friend: ${e.detail.name}!`);
      clearTimeout(timer);
      timer = setTimeout(() => setSticker(null), 4500);
    };
    window.addEventListener('arthur:sticker', show);
    return () => { clearTimeout(timer); window.removeEventListener('arthur:sticker', show); };
  }, []);

  if (!sticker) return null;
  return (
    <div className="fixed right-5 bottom-5 z-[184] pointer-events-none animate-bounce-in">
      <div className="w-44 h-44 rounded-[36px] border-[10px] border-white p-3 shadow-aw-lg rotate-6" style={{ background: sticker.bg }}>
        <Sprite sprite={{ actor: sticker.id, mood: sticker.mood, pose: sticker.pose }} />
      </div>
    </div>
  );
}
