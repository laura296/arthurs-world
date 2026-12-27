import { lazy, Suspense, useLayoutEffect } from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { setGlobalMute } from './hooks/useSound';
import { SectionProvider } from './contexts/SectionContext';
import ArthurBear from './components/ArthurBear';
import GameErrorBoundary from './components/GameErrorBoundary';
import PageTransition from './components/PageTransition';
import { SessionTimerProvider } from './components/SessionTimer';
import StickerToast from './components/StickerToast';

// Lazy load all routes
const Home = lazy(() => import('./pages/Home'));
const StickerBook = lazy(() => import('./pages/StickerBook'));
const GameGrid = lazy(() => import('./pages/GameGrid'));
const BubblePop = lazy(() => import('./games/BubblePop'));
const FeedAnimals = lazy(() => import('./games/FeedAnimals'));
const PopCritters = lazy(() => import('./games/PopCritters'));
const Colouring = lazy(() => import('./games/Colouring'));
const ColouringBook = lazy(() => import('./games/ColouringBook'));
const DotArt = lazy(() => import('./games/DotArt'));
const StampArt = lazy(() => import('./games/StampArt'));
const MusicPad = lazy(() => import('./games/MusicPad'));
const Xylophone = lazy(() => import('./games/Xylophone'));
const DrumPad = lazy(() => import('./games/DrumPad'));
const AnimalSounds = lazy(() => import('./games/AnimalSounds'));
const MemoryMatch = lazy(() => import('./games/MemoryMatch'));
const FarmBook = lazy(() => import('./games/FarmBook'));
const ThreeLittlePigs = lazy(() => import('./stories/ThreeLittlePigs'));
const Goldilocks = lazy(() => import('./stories/Goldilocks'));
const RedRidingHood = lazy(() => import('./stories/RedRidingHood'));
const WhaleThroat = lazy(() => import('./stories/WhaleThroat'));
const CamelHump = lazy(() => import('./stories/CamelHump'));
const RhinoSkin = lazy(() => import('./stories/RhinoSkin'));
const LeopardSpots = lazy(() => import('./stories/LeopardSpots'));
const ElephantChild = lazy(() => import('./stories/ElephantChild'));
const OldManKangaroo = lazy(() => import('./stories/OldManKangaroo'));
const Armadillos = lazy(() => import('./stories/Armadillos'));
const FirstLetter = lazy(() => import('./stories/FirstLetter'));
const AlphabetMade = lazy(() => import('./stories/AlphabetMade'));
const CrabSea = lazy(() => import('./stories/CrabSea'));
const CatWalked = lazy(() => import('./stories/CatWalked'));
const ButterflyStamped = lazy(() => import('./stories/ButterflyStamped'));
const BuildAScene = lazy(() => import('./games/BuildAScene'));
const ShapeMatch = lazy(() => import('./games/ShapeMatch'));
const EllieStorybook = lazy(() => import('./stories/ellie/EllieStorybook'));
const VideoPlayer = lazy(() => import('./games/VideoPlayer'));
// Feelings Books
const FeelingsMonster = lazy(() => import('./stories/feelings/FeelingsMonster'));
const WhenIFeelBig = lazy(() => import('./stories/feelings/WhenIFeelBig'));
const MyFeelingsFriends = lazy(() => import('./stories/feelings/MyFeelingsFriends'));
// Aesop's Fables
const TortoiseAndHare = lazy(() => import('./stories/aesop/TortoiseAndHare'));
const LionAndMouse = lazy(() => import('./stories/aesop/LionAndMouse'));
const BoyWhoCriedWolf = lazy(() => import('./stories/aesop/BoyWhoCriedWolf'));
const AntAndGrasshopper = lazy(() => import('./stories/aesop/AntAndGrasshopper'));
const FoxAndGrapes = lazy(() => import('./stories/aesop/FoxAndGrapes'));
const TownMouseCountryMouse = lazy(() => import('./stories/aesop/TownMouseCountryMouse'));
// DisneyHub removed — Disney content integrated into main categories
const Cinderella = lazy(() => import('./stories/disney/Cinderella'));
const SnowWhite = lazy(() => import('./stories/disney/SnowWhite'));
const CaptainHook = lazy(() => import('./stories/disney/CaptainHook'));
const WinnieThePooh = lazy(() => import('./stories/disney/WinnieThePooh'));
const FairyDust = lazy(() => import('./games/FairyDust'));
const HoneyHunt = lazy(() => import('./games/HoneyHunt'));
const HadesRiverStyx = lazy(() => import('./games/HadesRiverStyx'));
const UrsulaPotions = lazy(() => import('./games/UrsulaPotions'));
const PuppyWash = lazy(() => import('./games/PuppyWash'));
const InsideOutHub = lazy(() => import('./games/inside-out/InsideOutHub'));
const ControlPanelMeltdown = lazy(() => import('./games/inside-out/ControlPanelMeltdown'));
const AngerCoolDown = lazy(() => import('./games/inside-out/AngerCoolDown'));
const AlarmAvalanche = lazy(() => import('./games/inside-out/AlarmAvalanche'));
const ChainReactionCrisis = lazy(() => import('./games/inside-out/ChainReactionCrisis'));
const MadHatterTeaParty = lazy(() => import('./games/alice/MadHatterTeaParty'));
const TortoiseHareRace = lazy(() => import('./games/TortoiseHareRace'));
const CountingGarden = lazy(() => import('./games/CountingGarden'));
const ColourSort = lazy(() => import('./games/ColourSort'));
const MorningRoutine = lazy(() => import('./games/MorningRoutine'));
const SparkleTeeth = lazy(() => import('./games/SparkleTeeth'));
const ArthursLunchbox = lazy(() => import('./games/ArthursLunchbox'));
const ABCAdventure = lazy(() => import('./games/ABCAdventure'));
const NumberLine = lazy(() => import('./games/NumberLine'));
const StackBricks = lazy(() => import('./games/StackBricks'));
const OddOnePicks = lazy(() => import('./games/OddOnePicks'));

/** Shown for a blink while a screen loads. No words: Arthur is there, that's enough. */
function Loading() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6"
         style={{ background: 'radial-gradient(circle at 50% 42%, #fff3cf, #f9c877 85%)' }}>
      <ArthurBear expression="happy" size={150} className="animate-float" />
      <div className="flex gap-3" aria-label="Loading">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-4 h-4 rounded-full bg-aw-amber"
               style={{ animation: `loadingDot 1.2s ease-in-out ${i * 0.2}s infinite` }} />
        ))}
      </div>
    </div>
  );
}

/** Reads :mode param and sets global mute accordingly */
function MuteByMode({ children }) {
  const { mode } = useParams();

  // Layout effect: Quiet has to be on before the game's own effects make a sound
  useLayoutEffect(() => {
    setGlobalMute(mode === 'quiet');
  }, [mode]);

  return children;
}

// ── Shorthand wrappers ──────────────────────────────────────────────
const M = ({ children }) => <MuteByMode>{children}</MuteByMode>;
const S = ({ children }) => <SectionProvider>{children}</SectionProvider>;
const E = ({ children }) => <GameErrorBoundary>{children}</GameErrorBoundary>;

/** Page route: wraps in PageTransition for entrance animation */
const P = ({ children, variant }) => <PageTransition variant={variant}>{children}</PageTransition>;
/** Game route: MuteByMode + SectionProvider + ErrorBoundary + PageTransition */
const G = ({ children }) => <M><S><E><P>{children}</P></E></S></M>;

/**
 * The games were laid out in rem for a phone-sized screen. Growing the root
 * font size with the screen scales buttons, text and spacing up to iPad size
 * without touching any drag or canvas coordinates. See `.aw-big` in index.css.
 */
function Big({ children }) {
  useLayoutEffect(() => {
    document.documentElement.classList.add('aw-big');
    return () => document.documentElement.classList.remove('aw-big');
  }, []);
  return <G>{children}</G>;
}

// ── Routes ──────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<P><Home /></P>} />
      <Route path="/stickers" element={<P><StickerBook /></P>} />

      {/* Mode-aware hub routes */}
      <Route path="/games/:mode/:section" element={<M><S><P><GameGrid /></P></S></M>} />

        {/* Individual games/stories */}
        <Route path="/games/:mode/:section/bubble-pop" element={<Big><BubblePop /></Big>} />
        <Route path="/games/:mode/:section/feed-animals" element={<Big><FeedAnimals /></Big>} />
        <Route path="/games/:mode/:section/pop-critters" element={<Big><PopCritters /></Big>} />
        <Route path="/games/:mode/:section/colouring-book" element={<Big><ColouringBook /></Big>} />
        <Route path="/games/:mode/:section/free-art" element={<Big><Colouring /></Big>} />
        <Route path="/games/:mode/:section/dot-art" element={<Big><DotArt /></Big>} />
        <Route path="/games/:mode/:section/stamp-art" element={<Big><StampArt /></Big>} />
        <Route path="/games/:mode/:section/music-pad" element={<Big><MusicPad /></Big>} />
        <Route path="/games/:mode/:section/xylophone" element={<Big><Xylophone /></Big>} />
        <Route path="/games/:mode/:section/drum-pad" element={<Big><DrumPad /></Big>} />
        <Route path="/games/:mode/:section/animal-sounds" element={<Big><AnimalSounds /></Big>} />
        <Route path="/games/:mode/:section/memory-match" element={<Big><MemoryMatch /></Big>} />
        <Route path="/games/:mode/:section/farm-book" element={<G><FarmBook /></G>} />
        <Route path="/games/:mode/:section/three-pigs" element={<G><ThreeLittlePigs /></G>} />
        <Route path="/games/:mode/:section/goldilocks" element={<G><Goldilocks /></G>} />
        <Route path="/games/:mode/:section/red-riding" element={<G><RedRidingHood /></G>} />
        <Route path="/games/:mode/:section/whale-throat" element={<G><WhaleThroat /></G>} />
        <Route path="/games/:mode/:section/camel-hump" element={<G><CamelHump /></G>} />
        <Route path="/games/:mode/:section/rhino-skin" element={<G><RhinoSkin /></G>} />
        <Route path="/games/:mode/:section/leopard-spots" element={<G><LeopardSpots /></G>} />
        <Route path="/games/:mode/:section/elephant-child" element={<G><ElephantChild /></G>} />
        <Route path="/games/:mode/:section/old-man-kangaroo" element={<G><OldManKangaroo /></G>} />
        <Route path="/games/:mode/:section/armadillos" element={<G><Armadillos /></G>} />
        <Route path="/games/:mode/:section/first-letter" element={<G><FirstLetter /></G>} />
        <Route path="/games/:mode/:section/alphabet-made" element={<G><AlphabetMade /></G>} />
        <Route path="/games/:mode/:section/crab-sea" element={<G><CrabSea /></G>} />
        <Route path="/games/:mode/:section/cat-walked" element={<G><CatWalked /></G>} />
        <Route path="/games/:mode/:section/butterfly-stamped" element={<G><ButterflyStamped /></G>} />
        <Route path="/games/:mode/:section/build-a-scene" element={<Big><BuildAScene /></Big>} />
        <Route path="/games/:mode/:section/shape-match" element={<Big><ShapeMatch /></Big>} />
        <Route path="/games/:mode/:section/ellie-tiny-folk" element={<G><EllieStorybook /></G>} />
        <Route path="/games/:mode/:section/video/:videoId" element={<Big><VideoPlayer /></Big>} />

        {/* Feelings Books */}
        <Route path="/games/:mode/:section/feelings-monster" element={<G><FeelingsMonster /></G>} />
        <Route path="/games/:mode/:section/when-i-feel-big" element={<G><WhenIFeelBig /></G>} />
        <Route path="/games/:mode/:section/feelings-friends" element={<G><MyFeelingsFriends /></G>} />

        {/* Aesop's Fables */}
        <Route path="/games/:mode/:section/tortoise-hare" element={<G><TortoiseAndHare /></G>} />
        <Route path="/games/:mode/:section/lion-mouse" element={<G><LionAndMouse /></G>} />
        <Route path="/games/:mode/:section/boy-cried-wolf" element={<G><BoyWhoCriedWolf /></G>} />
        <Route path="/games/:mode/:section/ant-grasshopper" element={<G><AntAndGrasshopper /></G>} />
        <Route path="/games/:mode/:section/fox-grapes" element={<G><FoxAndGrapes /></G>} />
        <Route path="/games/:mode/:section/town-country-mouse" element={<G><TownMouseCountryMouse /></G>} />

        {/* Disney-origin content (now in games/books) */}
        <Route path="/games/:mode/:section/cinderella" element={<G><Cinderella /></G>} />
        <Route path="/games/:mode/:section/snow-white" element={<G><SnowWhite /></G>} />
        <Route path="/games/:mode/:section/captain-hook" element={<G><CaptainHook /></G>} />
        <Route path="/games/:mode/:section/winnie-the-pooh" element={<G><WinnieThePooh /></G>} />
        <Route path="/games/:mode/:section/fairy-dust" element={<Big><FairyDust /></Big>} />
        <Route path="/games/:mode/:section/hades-river-styx" element={<Big><HadesRiverStyx /></Big>} />
        <Route path="/games/:mode/:section/ursula-potions" element={<Big><UrsulaPotions /></Big>} />
        <Route path="/games/:mode/:section/honey-hunt" element={<Big><HoneyHunt /></Big>} />
        <Route path="/games/:mode/:section/inside-out-hub" element={<Big><InsideOutHub /></Big>} />
        <Route path="/games/:mode/:section/control-panel-meltdown" element={<Big><ControlPanelMeltdown /></Big>} />
        <Route path="/games/:mode/:section/anger-cool-down" element={<Big><AngerCoolDown /></Big>} />
        <Route path="/games/:mode/:section/alarm-avalanche" element={<Big><AlarmAvalanche /></Big>} />
        <Route path="/games/:mode/:section/chain-reaction-crisis" element={<Big><ChainReactionCrisis /></Big>} />
        <Route path="/games/:mode/:section/puppy-wash" element={<Big><PuppyWash /></Big>} />

        {/* Educational games */}
        <Route path="/games/:mode/:section/counting-garden" element={<Big><CountingGarden /></Big>} />
        <Route path="/games/:mode/:section/colour-sort" element={<Big><ColourSort /></Big>} />
        <Route path="/games/:mode/:section/abc-adventure" element={<Big><ABCAdventure /></Big>} />
        <Route path="/games/:mode/:section/number-line" element={<Big><NumberLine /></Big>} />
        <Route path="/games/:mode/:section/stack-bricks" element={<Big><StackBricks /></Big>} />
        <Route path="/games/:mode/:section/odd-one-picks" element={<Big><OddOnePicks /></Big>} />

        {/* Aesop's Fables — Games */}
        <Route path="/games/:mode/:section/tortoise-hare-race" element={<Big><TortoiseHareRace /></Big>} />

        {/* Alice in Wonderland */}
        <Route path="/games/:mode/:section/mad-hatter-tea-party" element={<Big><MadHatterTeaParty /></Big>} />

        {/* Self-Care */}
        <Route path="/games/:mode/:section/morning-routine" element={<Big><MorningRoutine /></Big>} />
        <Route path="/games/:mode/:section/sparkle-teeth" element={<Big><SparkleTeeth /></Big>} />
        <Route path="/games/:mode/:section/arthurs-lunchbox" element={<Big><ArthursLunchbox /></Big>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  );
}

export default function App() {
  return (
    <SessionTimerProvider>
      <Suspense fallback={<Loading />}>
        <AppRoutes />
        <StickerToast />
      </Suspense>
    </SessionTimerProvider>
  );
}
