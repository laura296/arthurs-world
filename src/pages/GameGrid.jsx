import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import BackButton from '../components/BackButton';
import PictureCard from '../components/PictureCard';
import SectionBackground from '../components/backgrounds/SectionBackground';
import Cover from '../components/theatre/Cover';
import games from '../data/games';
import { SECTIONS } from '../data/sections';
import { useAmbient } from '../hooks/useAmbient';
import { sayLabel } from '../hooks/useNarration';
import { playSectionTap } from '../hooks/useSound';
import { rememberGame } from '../lib/recents';

/** Group games by their `group` field, preserving insertion order */
function groupGames(items) {
  const groups = new Map();
  for (const g of items) groups.set(g.group, [...(groups.get(g.group) || []), g]);
  return [...groups];
}

const scrollPositions = {}; // coming back from a book returns to that shelf, not the top

/** Every game, book, song or video in one section, as big picture cards. */
export default function GameGrid() {
  const { mode, section } = useParams();
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const [more, setMore] = useState(false);
  const meta = SECTIONS.find(s => s.id === section);

  useAmbient(section);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;
    el.scrollTop = scrollPositions[section] || 0;
    const check = () => {
      scrollPositions[section] = el.scrollTop;
      setMore(el.scrollTop < el.scrollHeight - el.clientHeight - 60);
    };
    check();
    el.addEventListener('scroll', check, { passive: true });
    return () => el.removeEventListener('scroll', check);
  }, [section]);

  if (!meta) return <Navigate to="/" replace />;

  const groups = groupGames(games.filter(g => g.category === section));

  return (
    <div className="relative w-full h-full bg-night overflow-hidden">
      <SectionBackground section={section} />
      <BackButton />

      <div ref={scrollRef} className="relative z-10 h-full overflow-y-auto no-scrollbar px-6"
           style={{ paddingTop: 'max(22px, env(safe-area-inset-top))' }}>
        <h1 className="h-[68px] flex items-center justify-center font-heading text-5xl text-white animate-spring-in"
            style={{ textShadow: `0 4px 0 ${meta.rim}, 0 8px 18px rgba(43,22,80,0.45)` }}>
          {meta.label}
        </h1>

        <div className="max-w-6xl mx-auto pb-28">
          {groups.map(([group, items]) => (
            <section key={group || 'all'} className="mt-7">
              {groups.length > 1 && (
                <h2 className="mb-4 w-fit rounded-full bg-[#fffaf0]/90 px-6 py-2 font-heading text-xl text-amber-900 shadow-aw">{group}</h2>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {items.map((game, i) => (
                  <PictureCard key={game.id} label={game.title} rim={meta.rim} delay={Math.min(i, 8) * 0.04}
                    labelClass="text-xl" className="aspect-square"
                    onClick={() => {
                      playSectionTap(section);
                      sayLabel(game.title);
                      rememberGame(game.id);
                      navigate(`/games/${mode}/${section}/${game.path}`);
                    }}>
                    <Cover game={game} />
                  </PictureCard>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {more && (
        <button aria-label="See more"
          onClick={() => scrollRef.current.scrollBy({ top: scrollRef.current.clientHeight * 0.7, behavior: 'smooth' })}
          className="aw-chunky absolute bottom-6 right-6 z-30 w-20 h-20 rounded-full bg-aw-amber text-white border-4 border-white
                     shadow-aw-lg flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-11 h-11 aw-bob" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5.5 9 12 15.5 18.5 9" />
          </svg>
        </button>
      )}
    </div>
  );
}
