import { useCallback, useState } from 'react';
import BackButton from '../../components/BackButton';
import SayBubble from '../../components/SayBubble';
import { useCelebration } from '../../components/CelebrationOverlay';
import { useParticleBurst } from '../../components/ParticleBurst';
import { MemoryOrb } from './Characters';
import { FRIENDS, addOrb } from './insideOutData';
import { playPhaseTransition } from './insideOutSounds';
import Headquarters from './Headquarters';
import FriendHunt from './FriendHunt';
import CoolFlames from './CoolFlames';
import PopWorries from './PopWorries';

const PLAYS = { hunt: FriendHunt, cool: CoolFlames, pop: PopWorries };

/**
 * One Inside Out game: a few gentle steps, a friend who says what to do, and a
 * memory orb at the end. Nothing is timed and nothing can be lost.
 *
 * @param {string} orb - friend id whose colour the memory orb takes
 * @param {Array<{play: 'hunt'|'cool'|'pop', friend: string, say: string}>} steps - other keys go to the play component
 */
export default function HeadquartersGame({ orb, steps }) {
  const [step, setStep] = useState(0);
  const [round, setRound] = useState(0);
  const { burst, ParticleLayer } = useParticleBurst();
  const { celebrate, CelebrationLayer } = useCelebration();
  const done = step >= steps.length;
  const { play, friend, say, ...props } = steps[Math.min(step, steps.length - 1)];
  const Play = PLAYS[play];
  const { Char, happy } = FRIENDS[friend];

  const onHit = useCallback((e, color) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, { count: 14, spread: 110, colors: [color, '#fff', '#fde68a'] });
  }, [burst]);

  const onDone = useCallback(() => {
    playPhaseTransition();
    setStep(step + 1);
    if (step + 1 === steps.length) {
      addOrb(FRIENDS[orb].color);
      celebrate();
    }
  }, [step, steps.length, orb, celebrate]);

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      <Headquarters tint={FRIENDS[friend].color} />
      <BackButton />

      <div className="absolute top-6 inset-x-0 z-10 flex justify-center gap-3">
        {steps.map((s, i) => (
          <div key={i} className={`w-9 h-9 rounded-full border-4 border-white transition-all duration-500 ${i === step ? 'scale-125' : ''}`}
               style={{ background: i < step ? FRIENDS[s.friend].color : 'rgba(255,255,255,0.45)' }} />
        ))}
      </div>

      {done ? (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6">
          <div className="flex items-end gap-6">
            {friend !== 'joy' && <div className="animate-io-breathe"><Char size={150} expression={happy} /></div>}
            <div className="animate-dance"><FRIENDS.joy.Char size={180} expression="excited" /></div>
            <div className="animate-bounce-in"><MemoryOrb color={FRIENDS[orb].color} size={130} pulse /></div>
          </div>
          <button aria-label="Play again" onClick={() => { setStep(0); setRound(round + 1); }}
            className="w-28 h-28 rounded-full bg-white border-8 border-amber-300 shadow-aw-lg flex items-center justify-center active:scale-90 transition-transform">
            <svg viewBox="0 0 24 24" className="w-14 h-14" fill="none" stroke="#e67e22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v5h-5" />
            </svg>
          </button>
        </div>
      ) : (
        <>
          <div className="absolute inset-x-4 top-[13%] bottom-[25%] landscape:bottom-[27%] z-10">
            <Play key={`${round}-${step}`} {...props} onHit={onHit} onDone={onDone} />
          </div>
          <div className="absolute left-5 bottom-3 z-20 flex items-center gap-4 pointer-events-none">
            <div className="animate-io-breathe"><Char size={118} /></div>
            <SayBubble text={say} delay={300} />
          </div>
        </>
      )}

      <ParticleLayer />
      <CelebrationLayer />
    </div>
  );
}
