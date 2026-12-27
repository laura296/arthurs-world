import BackButton from './BackButton';
import { playPop, playTap } from '../hooks/useSound';

/**
 * LevelSelect — child-friendly level picker grid with stars.
 * No reading needed: numbers or pictures, stars, and sleepy locks.
 *
 * @param {string} title — emoji + title (e.g. "🫧 Bubble Pop")
 * @param {number} totalLevels — total number of levels
 * @param {number} highestUnlocked — highest level the player can access
 * @param {Object} stars — { [levelNum]: 0-3 } stars per level
 * @param {Function} onSelect — called with level number when tapped
 * @param {string} bg — CSS background
 * @param {Array} levelLabels — optional array of emoji/labels per level
 */
export default function LevelSelect({ title, totalLevels, highestUnlocked, stars, onSelect, bg, levelLabels }) {
  return (
    <div className="relative w-full h-full overflow-y-auto no-scrollbar flex flex-col"
      style={{ background: bg || 'linear-gradient(180deg, #87CEEB 0%, #38bdf8 100%)' }}>
      <BackButton />

      <h2 className="shrink-0 mx-auto mt-5 max-w-[calc(100%-220px)] rounded-full bg-[#fffaf0]/95 px-9 py-3 text-center font-heading text-amber-900
                     text-[clamp(26px,5vmin,42px)] leading-tight shadow-aw-lg animate-bounce-in">
        {title}
      </h2>

      <div className="flex-1 flex items-center justify-center px-8 py-6">
        <div className="grid grid-cols-3 sm:grid-cols-4 landscape:grid-cols-5 gap-6 w-full max-w-4xl">
          {Array.from({ length: totalLevels }, (_, i) => i + 1).map((lvl) => {
            const unlocked = lvl <= highestUnlocked;
            const isNext = lvl === highestUnlocked && !stars[lvl];
            return (
              <div key={lvl} className="animate-spring-in" style={{ animationDelay: `${lvl * 0.04}s`, animationFillMode: 'backwards' }}>
                <button
                  onClick={() => { if (unlocked) { playPop(); onSelect(lvl); } else playTap(); }}
                  aria-label={unlocked ? `Level ${lvl}` : `Level ${lvl}, not open yet`}
                  className={`aw-chunky w-full aspect-square rounded-[32px] border-[6px] flex flex-col items-center justify-center gap-2
                    ${unlocked ? 'bg-[#fffaf0] border-white shadow-aw-lg' : 'bg-violet-900/15 border-white/40'}
                    ${isNext ? 'aw-beat' : ''}`}
                >
                  {unlocked ? (
                    <>
                      <span className="font-heading text-amber-800 leading-none text-[clamp(34px,7vmin,60px)]">{levelLabels?.[lvl - 1] || lvl}</span>
                      <span className="flex gap-1" aria-hidden="true">
                        {[1, 2, 3].map(s => (
                          <svg key={s} viewBox="0 0 22 22" className="w-[clamp(18px,3.4vmin,28px)]">
                            <path d="M11 1.5 13.8 7.7 20.5 8.4 15.5 13 17 19.7 11 16.2 5 19.7 6.5 13 1.5 8.4 8.2 7.700z"
                              fill={s <= (stars[lvl] || 0) ? '#ffc928' : '#eadfce'} stroke={s <= (stars[lvl] || 0) ? '#e09a10' : '#d6c6ae'}
                              strokeWidth="1.5" strokeLinejoin="round" />
                          </svg>
                        ))}
                      </span>
                    </>
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-[42%]" aria-hidden="true">
                      <path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="2.6" strokeLinecap="round" />
                      <rect x="5" y="10.5" width="14" height="10.5" rx="3.5" fill="#fff" fillOpacity="0.75" />
                    </svg>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
