import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ArthurBear from '../components/ArthurBear';
import DownloadAll from '../components/DownloadAll';
import HoldButton from '../components/HoldButton';
import PictureCard from '../components/PictureCard';
import { useSessionTimer } from '../components/SessionTimer';
import GoldenHourScene from '../components/scenes/GoldenHourScene';
import Cover from '../components/theatre/Cover';
import Prop from '../components/theatre/Prop';
import games from '../data/games';
import { SECTIONS } from '../data/sections';
import { sayLabel } from '../hooks/useNarration';
import { playBoing, playNavigate, playSparkle, setGlobalMute } from '../hooks/useSound';
import { getQuiet, saveQuiet } from '../lib/quietMode';
import { getRecents } from '../lib/recents';

const HELLOS = ['Hello! What shall we play?', 'Hee hee, that tickles!', "I'm Arthur Bear!", 'Shall we read a story?', 'You found me!'];

function DockButton({ onClick, label, bg, children }) {
  return (
    <button onClick={onClick} aria-label={label}
      className="aw-chunky relative w-24 h-24 rounded-[30px] border-[6px] border-[#fffaf0] shadow-aw-lg p-2 overflow-hidden shrink-0"
      style={{ background: bg }}>
      {children}
    </button>
  );
}

/** For grown-ups, behind a hold: the bedtime timer and the offline download. */
function GrownUps({ onClose }) {
  const { openPicker } = useSessionTimer();
  return (
    <div className="fixed inset-0 z-[170] flex items-center justify-center bg-indigo-950/50 p-6" onClick={onClose}>
      <div className="bg-[#fffaf0] rounded-[32px] p-8 w-full max-w-md flex flex-col gap-5 text-center animate-spring-in"
           onClick={e => e.stopPropagation()}>
        <h2 className="font-heading text-3xl text-amber-900">For grown-ups</h2>
        <button onClick={() => { onClose(); openPicker(); }}
          className="rounded-full bg-indigo-500 text-white font-heading text-xl py-4 active:scale-95 transition-transform">
          Set a bedtime timer
        </button>
        <DownloadAll />
        <button onClick={onClose} className="font-body font-semibold text-lg text-amber-800 py-3">Close</button>
      </div>
    </div>
  );
}

/** Home: Arthur, the places to go, and a dock of favourites. Works without reading a word. */
export default function Home() {
  const navigate = useNavigate();
  const [quiet, setQuiet] = useState(getQuiet);
  const [showGrownUps, setShowGrownUps] = useState(false);
  const [hops, setHops] = useState(0);
  const hello = useRef(0);

  const mode = quiet ? 'quiet' : 'all';
  const sections = SECTIONS.filter(s => !(quiet && s.loud));
  const playable = games.filter(g => sections.some(s => s.id === g.category));
  const recents = getRecents().map(id => playable.find(g => g.id === id)).filter(Boolean).slice(0, 3);

  // Going home from a quiet game must not leave sound off, nor the other way round
  setGlobalMute(quiet);

  const open = (game) => {
    playNavigate();
    sayLabel(game.title);
    navigate(`/games/${mode}/${game.category}/${game.path}`);
  };

  const tapArthur = () => {
    playBoing();
    sayLabel(HELLOS[hello.current++ % HELLOS.length]);
    setHops(h => h + 1);
  };

  const toggleQuiet = () => {
    const next = !quiet;
    setQuiet(next);
    saveQuiet(next);
    setGlobalMute(next);
    if (!next) { playSparkle(); sayLabel('Sound on!'); }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-aw-warm">
      <GoldenHourScene />
      <div className={`absolute inset-0 pointer-events-none transition-colors duration-700 ${quiet ? 'bg-indigo-900/45' : 'bg-transparent'}`} />

      <div className="relative z-10 h-full overflow-y-auto no-scrollbar">
        <div className="min-h-full mx-auto max-w-6xl px-6 flex flex-col justify-between gap-5"
             style={{ paddingTop: 'max(20px, env(safe-area-inset-top))', paddingBottom: 'max(20px, env(safe-area-inset-bottom))' }}>

          <header className="flex items-center justify-center gap-4 animate-spring-in">
            <button onClick={tapArthur} aria-label="Arthur Bear">
              <span key={hops} className={`block ${hops ? 'animate-hop-bounce' : ''}`}>
                <ArthurBear expression={quiet ? 'sleepy' : 'excited'} size={132} />
              </span>
            </button>
            <h1 className="font-heading text-white text-[clamp(38px,7.4vmin,68px)] leading-none"
                style={{ textShadow: '0 4px 0 #c2620f, 0 8px 20px rgba(80,40,90,0.35)' }}>
              Arthur&rsquo;s World
            </h1>
          </header>

          <main className="flex-1 grid grid-cols-2 landscape:grid-cols-3 auto-rows-fr gap-6">
            {sections.map((s, i) => (
              <PictureCard key={s.id} label={s.label} rim={s.rim} delay={i * 0.06} labelClass="text-3xl"
                className="min-h-[190px]"
                onClick={() => { playNavigate(); sayLabel(s.label); navigate(`/games/${mode}/${s.id}`); }}>
                <img src={s.cover} alt="" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
              </PictureCard>
            ))}
            <PictureCard label="Surprise!" rim="#b06ad8" delay={sections.length * 0.06} labelClass="text-3xl"
              className="min-h-[190px]"
              onClick={() => {
                playSparkle();
                open(playable[Math.floor(Math.random() * playable.length)]);
              }}>
              <span className="absolute inset-0 flex items-center justify-center pb-6"
                    style={{ background: 'radial-gradient(circle at 50% 40%, #ffe7fb, #cf9cf0 80%)' }}>
                <span className="block h-[72%] aspect-square aw-rock"><Prop name="present" /></span>
              </span>
            </PictureCard>
          </main>

          <footer className="flex items-center justify-center gap-4 flex-wrap">
            <DockButton label="Sticker book" bg="#ffd6e7"
              onClick={() => { playNavigate(); sayLabel('Sticker book'); navigate('/stickers'); }}>
              <span className="block aw-beat"><Prop name="star" /></span>
            </DockButton>
            <DockButton label={quiet ? 'Turn sound on' : 'Quiet mode'} bg={quiet ? '#3f3f8f' : '#bfe6fb'} onClick={toggleQuiet}>
              <Prop name={quiet ? 'moon' : 'sun'} />
            </DockButton>
            {recents.length > 0 && <span className="w-1.5 h-16 rounded-full bg-white/60" aria-hidden="true" />}
            {recents.map(g => (
              <DockButton key={g.id} label={`Play ${g.title} again`} bg="#ffe9c2" onClick={() => open(g)}><Cover game={g} /></DockButton>
            ))}
            <HoldButton onHold={() => setShowGrownUps(true)} ms={1500} aria-label="Grown-ups: press and hold"
              className="rounded-full bg-black/25 text-white/90 font-body font-semibold text-sm px-4 h-12 ml-1">
              Grown-ups: hold
            </HoldButton>
          </footer>
        </div>
      </div>

      {showGrownUps && <GrownUps onClose={() => setShowGrownUps(false)} />}
    </div>
  );
}
