import { memo, useId } from 'react';

/**
 * Painted backdrops for the storybook theatre: layered hills, soft light and a
 * little movement. `place` is a key in PLACES.
 */
const LAND = {
  //          sky top,   mid,       horizon,   far,       mid,       near,      sun glow
  meadow:   ['#7cc8f0', '#c9ecf5', '#fff1cf', '#a5d6a0', '#7cc472', '#57a854', '#fff3b8'],
  golden:   ['#8fd0ee', '#fbdca6', '#f9b65f', '#a9bd6c', '#8fae55', '#6d9443', '#fff3c4'],
  savanna:  ['#ffc870', '#ffdd9c', '#fff0c8', '#e9b866', '#dca24c', '#c98a38', '#fff8d8'],
  forest:   ['#8fd3c4', '#c5ebc6', '#f3f5c8', '#6fae84', '#4f9468', '#387a50', '#fcffd6'],
  dusk:     ['#4a4a8f', '#8f6bb0', '#f0a08a', '#5a5a94', '#454a80', '#333a69', '#ffd1a3'],
  night:    ['#1b1f55', '#3a3a85', '#7a62ae', '#3b4585', '#2e386f', '#232c59', '#c9c0ff'],
  snow:     ['#8fb4e0', '#c3daf2', '#eef4fc', '#c5d6ee', '#dde8f6', '#f8fbff', '#ffffff'],
  city:     ['#7cc8f0', '#d3ecfa', '#ffe9c2', '#b3a8d6', '#9d93c4', '#8a86a8', '#fff3b8'],
};

const ROOM = {
  //          wall,      wall light, pattern,  skirting,  floor,     floor dark
  cosy:     ['#f7d9a6', '#fff0cf', '#eebf7c', '#c98d54', '#d99e63', '#b87c45'],
  kitchen:  ['#bfe3df', '#e6f7f3', '#a3d3cd', '#fff8ea', '#e2b27c', '#c08d57'],
  palace:   ['#c9a5e8', '#eddcfb', '#b58af2', '#ffd97a', '#f0e4fa', '#cbb3e2'],
  cottage:  ['#e8c49a', '#fbe4c2', '#d6a874', '#8f5f3a', '#b98150', '#93623a'],
  bedroom:  ['#4f57a3', '#7f86cf', '#666fc0', '#cfc4f2', '#8a78bd', '#6b5c9e'],
};

/** Soft, abstract rooms for the feelings books: the colour *is* the feeling. */
const MOOD = {
  muddle: ['#d9c2ff', '#ffd6ea', '#c3a5f5'], yellow: ['#fff0a0', '#ffe066', '#ffc93a'], blue: ['#bcdcfa', '#8fbdf0', '#6c9be0'],
  red: ['#ffc3a8', '#ff9a7d', '#ef7560'], grey: ['#9d95c4', '#7d74a8', '#5f568a'], green: ['#d8f5cf', '#abe0ae', '#7fc48d'],
  pink: ['#ffe0ee', '#ffbdd8', '#ff98c0'], peach: ['#fff0d8', '#ffdcae', '#ffc487'],
};

const STARS = Array.from({ length: 46 }, (_, i) => [(i * 137) % 1000, (i * 89) % 520, 1.6 + (i % 4) * 0.9, i % 5]);
const Cloud = ({ x, y, s, o = 0.9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <g className="aw-drift" fill="#fff"><ellipse rx="90" ry="28" /><circle cx="-34" cy="-18" r="36" /><circle cx="20" cy="-30" r="46" /></g>
  </g>
);
const Bush = ({ x, y, s, fill }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}><circle cx="-34" r="34" /><circle cy="-20" r="44" /><circle cx="38" r="36" /></g>;
const Pine = ({ x, y, s, fill, trunk }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-10" y="-20" width="20" height="60" fill={trunk} /><path d="M0 -290 Q40 -210 66 -180 Q40 -178 34 -180 Q66 -120 92 -92 Q56 -88 44 -92 Q80 -40 112 -8 Q0 20 -112 -8 Q-80 -40 -44 -92 Q-56 -88 -92 -92 Q-66 -120 -34 -180 Q-40 -178 -66 -180 Q-40 -210 0 -290z" fill={fill} /></g>
);

function Landscape({ place, uid }) {
  const [top, mid, low, far, middle, near, glow] = LAND[place];
  const dark = place === 'night' || place === 'dusk';
  const woods = place === 'forest' || place === 'dusk';
  const petals = { meadow: ['#ff9ec0', '#fff', '#ffd84d'], golden: ['#ffcf6b', '#fff'], forest: ['#fff', '#ffd84d'] }[place];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.42" stopColor={mid} /><stop offset="0.68" stopColor={low} /></linearGradient>
        <radialGradient id={`${uid}glow`}><stop offset="0" stopColor={glow} stopOpacity="0.95" /><stop offset="1" stopColor={glow} stopOpacity="0" /></radialGradient>
        <linearGradient id={`${uid}near`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={near} /><stop offset="1" stopColor={place === 'snow' ? '#cfdcf2' : middle} /></linearGradient>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${uid}sky)`} />
      <circle cx={dark ? 760 : 700} cy="330" r="420" fill={`url(#${uid}glow)`} opacity={dark ? 0.35 : 0.8} />
      {dark && STARS.map(([x, y, r, d]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" className="aw-twinkle" style={{ animationDelay: `${d * 0.5}s` }} />)}
      {!dark && <><Cloud x={210} y={170} s={1.1} /><Cloud x={690} y={110} s={0.8} o={0.75} /><Cloud x={860} y={270} s={1} o={0.7} /></>}
      {/* The ground reaches up behind the cast, so everyone has something to stand on */}
      <g transform="translate(0 -185)">
      <path d="M0 610 Q160 500 350 570 Q540 480 720 560 Q860 500 1000 570 V1000 H0z" fill={far} />
      {place === 'city' && [[40, 150], [190, 230], [330, 130], [640, 170], [790, 250], [920, 150]].map(([x, h], i) => (
        <g key={x}><rect x={x - 55} y={620 - h} width="112" height={h + 60} rx="8" fill={['#f0a58a', '#8fb4e8', '#c9a5e8', '#f3c77e', '#8fd0c0', '#e99bb8'][i]} />
          {Array.from({ length: Math.floor(h / 48) }, (_, k) => <g key={k} fill="#fff3c0"><rect x={x - 34} y={642 - h + k * 46} width="24" height="28" rx="5" /><rect x={x + 12} y={642 - h + k * 46} width="24" height="28" rx="5" /></g>)}</g>))}
      {woods && [[70, 660, 1.2], [230, 630, 0.9], [420, 620, 0.7], [610, 622, 0.76], [790, 632, 0.95], [945, 664, 1.25]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} fill={dark ? '#3a3f78' : '#4c9068'} trunk={dark ? '#2a2c58' : '#7a5638'} />)}
      {place === 'snow' && [[110, 640, 0.8], [880, 640, 0.9], [760, 620, 0.55]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} fill="#a9c6e6" trunk="#8b83a8" />)}
      <path d="M0 680 Q220 600 450 660 Q700 600 1000 670 V1000 H0z" fill={middle} />
      {!woods && place !== 'snow' && place !== 'city' && <><Bush x={90} y={668} s={1} fill={far} /><Bush x={905} y={664} s={1.15} fill={far} /><Bush x={600} y={640} s={0.55} fill={far} /></>}
      <path d="M0 770 Q260 700 520 750 Q780 710 1000 768 V1200 H0z" fill={`url(#${uid}near)`} />
      {petals && Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 618.034 + i * i * 7) % 1000} cy={800 + ((i * 97 + i * i * 13) % 330)} r={4 + (i % 3) * 2} fill={petals[i % petals.length]} opacity="0.85" />)}
      {place === 'savanna' && Array.from({ length: 16 }, (_, i) => <path key={i} transform={`translate(${(i * 618 + i * i * 7) % 1000} ${830 + ((i * 97 + i * i * 13) % 320)})`} d="M0 0 q-6 -34 -20 -42 M0 0 q2 -40 4 -52 M0 0 q8 -30 22 -38" stroke="#f3c867" strokeWidth="6" fill="none" strokeLinecap="round" />)}
      </g>
      {place === 'snow' && STARS.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y * 1.7} r={r * 2.1} fill="#fff" className="aw-bob" />)}
      {place === 'city' && <><path d="M0 640 H1000 V780 H0z" fill="#6f6a90" /><path d="M20 710 H980" stroke="#ffe89a" strokeWidth="9" strokeDasharray="60 50" /></>}
    </>
  );
}

function Room({ place, uid }) {
  const [wall, light, pattern, skirt, floor, floorDark] = ROOM[place];
  return (
    <>
      <defs>
        <radialGradient id={`${uid}w`} cx="0.5" cy="0.32" r="0.75"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={wall} /></radialGradient>
        <linearGradient id={`${uid}fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={floor} /><stop offset="1" stopColor={floorDark} /></linearGradient>
        <pattern id={`${uid}p`} width="110" height="110" patternUnits="userSpaceOnUse">
          {place === 'palace' ? <path d="M55 12 L74 44 L55 76 L36 44z" fill={pattern} opacity="0.28" /> : place === 'kitchen' ? <path d="M0 0 H110 M0 0 V110" stroke={pattern} strokeWidth="5" opacity="0.7" /> : place === 'cottage' ? <path d="M0 0 V110" stroke={pattern} strokeWidth="6" opacity="0.8" /> : <circle cx="55" cy="55" r="11" fill={pattern} opacity="0.5" />}
        </pattern>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${uid}w)`} /><rect width="1000" height="560" fill={`url(#${uid}p)`} />
      {place === 'palace' && [90, 910].map(x => <g key={x}><rect x={x - 42} y="0" width="84" height="560" fill="#f8f0ff" /><rect x={x - 14} y="0" width="12" height="560" fill="#d9c5ee" /><rect x={x - 60} y="510" width="120" height="50" rx="8" fill="#ffd97a" /></g>)}
      <rect y="542" width="1000" height="34" fill={skirt} />
      <rect y="574" width="1000" height="426" fill={`url(#${uid}fl)`} />
      {place === 'palace' ? <path d="M330 574 H670 L830 1000 H170z" fill="#d94f70" opacity="0.9" /> : <ellipse cx="500" cy="730" rx="400" ry="100" fill={light} opacity="0.4" />}
    </>
  );
}

function Sea({ uid }) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fc6f2" /><stop offset="0.6" stopColor="#ffe9c2" /></linearGradient>
        <linearGradient id={`${uid}sea`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#55c2dd" /><stop offset="1" stopColor="#2478b8" /></linearGradient>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${uid}s)`} /><circle cx="780" cy="230" r="70" fill="#fff3b8" /><circle cx="780" cy="230" r="130" fill="#fff3b8" opacity="0.35" />
      <Cloud x={220} y={170} s={1.2} /><Cloud x={560} y={90} s={0.8} o={0.8} /><Cloud x={900} y={360} s={0.8} o={0.6} />
      <path d="M690 590 Q730 500 790 510 Q830 440 880 520 Q950 520 990 600z" fill="#8fc47f" /><path d="M640 600 Q820 560 1000 596 V612 H640z" fill="#f6dfa0" />
      <rect y="600" width="1000" height="400" fill={`url(#${uid}sea)`} />
      {[640, 710, 790, 880].map((y, i) => <path key={y} className="aw-drift" style={{ animationDelay: `${-i * 2}s` }} d={`M-100 ${y} ${Array.from({ length: 12 }, (_, k) => `q50 ${k % 2 ? 22 : -22} 100 0`).join(' ')}`} fill="none" stroke="#fff" strokeOpacity={0.5 - i * 0.08} strokeWidth="9" strokeLinecap="round" />)}
    </>
  );
}

function Mood({ place, uid }) {
  const [light, mid, deep] = MOOD[place];
  return (
    <>
      <defs><radialGradient id={`${uid}m`} cx="0.45" cy="0.42" r="0.8"><stop offset="0" stopColor={light} /><stop offset="0.6" stopColor={mid} /><stop offset="1" stopColor={deep} /></radialGradient></defs>
      <rect width="1000" height="1000" fill={`url(#${uid}m)`} />
      {[[150, 200, 120], [840, 150, 90], [900, 560, 140], [90, 640, 100], [520, 110, 60]].map(([x, y, r], i) => <circle key={x} className="aw-bob" style={{ animationDelay: `${-i}s` }} cx={x} cy={y} r={r} fill="#fff" opacity="0.18" />)}
      <path d="M0 600 Q260 520 520 570 Q780 530 1000 594 V1000 H0z" fill={deep} /><path d="M0 760 Q300 700 620 750 Q840 720 1000 760 V1000 H0z" fill="#fff" opacity="0.2" />
    </>
  );
}

function Stage({ place = 'meadow' }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
      {place in LAND ? <Landscape place={place} uid={uid} />
        : place in ROOM ? <Room place={place} uid={uid} />
        : place in MOOD ? <Mood place={place} uid={uid} />
        : <Sea uid={uid} />}
    </svg>
  );
}
export default memo(Stage);
