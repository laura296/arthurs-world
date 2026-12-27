import { memo, useId } from 'react';
import { CRITTERS, PEOPLE } from './cast';

/**
 * The storybook cast: soft, round, big-eyed characters drawn from one rig, so
 * every hero looks like they belong to the same world and can act out any mood.
 *
 * @param {string} who — key in CRITTERS or PEOPLE (see cast.js)
 * @param {'happy'|'joy'|'sad'|'angry'|'scared'|'sleep'|'cheeky'|'shy'|'wow'} [mood]
 * @param {'down'|'up'|'wave'|'hold'|'cross'} [pose]
 */
function Actor({ who, mood = 'happy', pose = 'down' }) {
  const uid = useId().replace(/:/g, '');
  const critter = CRITTERS[who];
  return (
    <svg viewBox="0 0 200 220" className="w-full h-full overflow-visible aw-breathe" aria-hidden="true"
         style={PEOPLE[who]?.hatTint ? { '--hat': PEOPLE[who].hatTint } : undefined}>
      {critter
        ? <Critter c={critter} mood={mood} pose={pose} uid={uid} />
        : <Person p={PEOPLE[who]} mood={mood} pose={pose} uid={uid} />}
    </svg>
  );
}
export default memo(Actor);

/** Light from the upper left, shadow falling to violet — never grey. */
function Fur({ id, light, base, shade }) {
  return (
    <radialGradient id={id} cx="0.36" cy="0.26" r="0.86">
      <stop offset="0" stopColor={light} />
      <stop offset="0.52" stopColor={base} />
      <stop offset="1" stopColor={shade} />
    </radialGradient>
  );
}

const ARMS = {
  //       left: x, y, angle    right: x, y, angle
  down:  [[58, 156, 22],  [142, 156, -22]],
  up:    [[46, 116, 142], [154, 116, -142]],
  wave:  [[58, 156, 22],  [156, 116, -142]],
  hold:  [[76, 158, -52], [124, 158, 52]],
  cross: [[80, 152, -72], [120, 152, 72]],
};

function Arms({ pose, fill, hand, sleeve }) {
  return (ARMS[pose] || ARMS.down).map(([x, y, a], i) => (
    <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
      {/* the inner group animates, so it never fights the placing transform */}
      <g className={pose === 'wave' && i === 1 ? 'aw-wave' : undefined}>
        <ellipse rx="12" ry="26" fill={sleeve || fill} />
        <ellipse cy="19" rx="12.5" ry="12" fill={hand || fill} />
      </g>
    </g>
  ));
}

function Eye({ x, y, r, mood, iris, side }) {
  if (mood === 'joy') {
    return <path d={`M${x - r} ${y + 3} Q${x} ${y - r * 1.3} ${x + r} ${y + 3}`} className="aw-line" strokeWidth="4.5" />;
  }
  if (mood === 'sleep' || (mood === 'cheeky' && side > 0)) {
    return <path d={`M${x - r} ${y} Q${x} ${y + r} ${x + r} ${y}`} className="aw-line" strokeWidth="4.5" />;
  }
  const wide = mood === 'scared' || mood === 'wow';
  const R = wide ? r * 1.18 : r;
  const look = mood === 'shy' ? [3, 3] : mood === 'sad' ? [0, 2] : [0, 0];
  const pupil = R * (mood === 'scared' ? 0.5 : 0.8);
  return (
    <g className="aw-blink" style={{ transformOrigin: `${x}px ${y}px` }}>
      <ellipse cx={x} cy={y} rx={R} ry={R * 1.14} fill="#fff" />
      <circle cx={x + look[0]} cy={y + 1 + look[1]} r={pupil} fill={iris} />
      <circle cx={x + look[0]} cy={y + 1 + look[1]} r={pupil * 0.62} fill="#1d1026" />
      <circle cx={x + look[0] - pupil * 0.34} cy={y + look[1] - pupil * 0.36} r={pupil * 0.36} fill="#fff" />
      <circle cx={x + look[0] + pupil * 0.36} cy={y + 2 + look[1] + pupil * 0.34} r={pupil * 0.17} fill="#fff" opacity="0.85" />
    </g>
  );
}

const BROWS = { angry: [-7, 6], sad: [6, -5], scared: [5, -4], shy: [4, -3] }; // outer, inner lift

function Face({ mood, eyeY, gap, r, iris = '#7a4a20', mouthY, brow = '#3b2417', blush = '#ff7d8c', mouth = true }) {
  const b = BROWS[mood];
  const [L, R] = [100 - gap, 100 + gap];
  return (
    <g>
      <ellipse cx={L - r * 0.9} cy={eyeY + r * 1.75} rx={r * 0.95} ry={r * 0.6} fill={blush} opacity="0.42" />
      <ellipse cx={R + r * 0.9} cy={eyeY + r * 1.75} rx={r * 0.95} ry={r * 0.6} fill={blush} opacity="0.42" />
      <Eye x={L} y={eyeY} r={r} mood={mood} iris={iris} side={-1} />
      <Eye x={R} y={eyeY} r={r} mood={mood} iris={iris} side={1} />
      {b && (
        <g fill="none" stroke={brow} strokeWidth="5" strokeLinecap="round">
          <path d={`M${L - r} ${eyeY - r * 1.55 + b[0]} L${L + r * 0.8} ${eyeY - r * 1.55 + b[1]}`} />
          <path d={`M${R + r} ${eyeY - r * 1.55 + b[0]} L${R - r * 0.8} ${eyeY - r * 1.55 + b[1]}`} />
        </g>
      )}
      {mouth && <Mouth mood={mood} y={mouthY} />}
      {mood === 'sad' && (
        <path className="aw-tear" fill="#6cc5ff"
              d={`M${L - r * 0.4} ${eyeY + r * 1.3} q7 11 0 15 q-7 -4 0 -15z`} />
      )}
    </g>
  );
}

function Mouth({ mood, y }) {
  switch (mood) {
    case 'joy': case 'wow': case 'cheeky':
      return (
        <g>
          <path d={`M85 ${y} Q100 ${y + 4} 115 ${y} Q113 ${y + 19} 100 ${y + 19} Q87 ${y + 19} 85 ${y}z`} fill="#6b1f2b" />
          <path d={`M91 ${y + 14} Q100 ${y + 7} 109 ${y + 14} Q105 ${y + 19} 100 ${y + 19} Q95 ${y + 19} 91 ${y + 14}z`} fill="#ff7d8c" />
        </g>
      );
    case 'sad': return <path d={`M89 ${y + 9} Q100 ${y - 2} 111 ${y + 9}`} className="aw-line" strokeWidth="4" />;
    case 'angry': return <path d={`M88 ${y + 7} Q100 ${y} 112 ${y + 7}`} className="aw-line" strokeWidth="4.5" />;
    case 'scared': return <ellipse cx="100" cy={y + 7} rx="7" ry="9" fill="#6b1f2b" />;
    case 'sleep': return <ellipse cx="100" cy={y + 5} rx="4.5" ry="5" fill="#6b1f2b" opacity="0.75" />;
    default: return <path d={`M88 ${y + 1} Q100 ${y + 13} 112 ${y + 1}`} className="aw-line" strokeWidth="4" />;
  }
}

/* ── Animals (and one monster) ─────────────────────────────────────────── */

function Ears({ c, g }) {
  const { inner = '#ffb8b8', base, shade } = c;
  const pair = (el) => <>{el}<g transform="matrix(-1 0 0 1 200 0)">{el}</g></>;
  switch (c.ears) {
    case 'round': return pair(<><circle cx="58" cy="42" r="20" fill={g} /><circle cx="59" cy="44" r="11.5" fill={inner} /></>);
    case 'big': return pair(<><circle cx="46" cy="46" r="29" fill={g} /><circle cx="48" cy="48" r="19" fill={inner} /></>);
    case 'pointy': return pair(<><path d="M50 62 Q42 18 52 8 Q78 20 88 42z" fill={g} /><path d="M56 50 Q51 26 56 19 Q70 28 77 40z" fill={inner} /></>);
    case 'long': return pair(<g className="aw-ear"><path d="M72 50 Q42 -4 58 -28 Q78 -34 92 38z" fill={g} /><path d="M74 38 Q55 0 63 -16 Q75 -14 85 34z" fill={inner} /></g>);
    case 'floppy': return pair(<path d="M62 42 Q28 34 26 78 Q28 104 46 100 Q60 88 64 60z" fill={shade} />);
    case 'tufts': return pair(<path d="M58 56 Q46 24 50 12 Q74 26 86 40z" fill={shade} />);
    case 'antennae': return pair(
      <g className="aw-ear" fill="none" stroke={shade} strokeWidth="5" strokeLinecap="round">
        <path d="M84 40 Q74 10 54 6" /><circle cx="53" cy="6" r="6" fill={base} stroke="none" />
      </g>);
    case 'horns': return pair(<path d="M66 44 Q50 32 54 10 Q74 16 82 36z" fill="#ffe9b0" />);
    default: return null;
  }
}

function Tail({ c }) {
  const { shade, base, belly } = c;
  switch (c.tail) {
    case 'bushy': return <g className="aw-tail"><path d="M136 188 Q196 194 190 128 Q178 96 160 124 Q164 160 132 166z" fill={base} /><path d="M190 128 Q178 96 160 124 Q168 134 176 132 Q184 136 190 128z" fill={belly} /></g>;
    case 'long': return <path className="aw-tail" d="M138 190 Q182 204 178 158 Q172 134 186 126" fill="none" stroke={shade} strokeWidth="8" strokeLinecap="round" />;
    case 'tuft': return <g className="aw-tail"><path d="M138 190 Q184 200 178 152" fill="none" stroke={base} strokeWidth="9" strokeLinecap="round" /><circle cx="178" cy="146" r="13" fill={c.mane} /></g>;
    case 'stripy': return <g className="aw-tail" fill="none" strokeLinecap="round"><path d="M138 190 Q188 200 178 138" stroke={base} strokeWidth="12" /><path d="M150 192 L154 200 M172 184 L183 188 M172 162 L186 162" stroke={c.stripe} strokeWidth="6" /></g>;
    case 'puff': return <circle cx="146" cy="190" r="15" fill={belly} />;
    default: return null;
  }
}

function Critter({ c, mood, pose, uid }) {
  const g = `url(#${uid}f)`;
  const bird = c.snout === 'beak' || c.snout === 'bill';
  const sleepy = mood === 'sleep';
  return (
    <>
      <defs><Fur id={`${uid}f`} light={c.light} base={c.base} shade={c.shade} /></defs>
      <ellipse cx="100" cy="211" rx="62" ry="8" fill="#2b1650" opacity="0.2" />
      <Tail c={c} />
      {c.spikes && <path d={SPIKES} fill={c.spikes} />}
      {c.shell && <><ellipse cx="100" cy="156" rx="67" ry="55" fill={c.shell} /><path d="M52 124 Q36 156 56 192 M148 124 Q164 156 144 192" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="7" strokeLinecap="round" /></>}
      {/* feet, body, tummy */}
      <ellipse cx="78" cy="203" rx="19" ry="11" fill={c.feet || c.shade} />
      <ellipse cx="122" cy="203" rx="19" ry="11" fill={c.feet || c.shade} />
      <ellipse cx="100" cy="164" rx={c.fat ? 52 : 45} ry="44" fill={g} />
      <ellipse cx="100" cy="172" rx={c.fat ? 34 : 28} ry="31" fill={c.belly} opacity="0.92" />
      {c.stripe && <path d="M57 150 q12 2 16 8 M56 170 q12 0 15 6 M143 150 q-12 2 -16 8 M144 170 q-12 0 -15 6" fill="none" stroke={c.stripe} strokeWidth="7" strokeLinecap="round" />}
      {c.shirt && <path d="M56 156 Q62 122 100 122 Q138 122 144 156 Q146 172 143 178 Q100 192 57 178 Q54 172 56 156z" fill={c.shirt} />}
      {c.scarf && <><path d="M62 130 Q100 150 138 130 L140 144 Q100 164 60 144z" fill={c.scarf} /><path d="M120 146 l16 32 l-16 5 l-10 -32z" fill={c.scarf} /></>}
      <Arms pose={pose} fill={c.wings || c.base} sleeve={c.shirt} />
      {/* head */}
      <g className={sleepy ? 'aw-nod' : undefined}>
        {c.mane && <path d={MANE} fill={c.mane} />}
        <Ears c={c} g={g} />
        <ellipse cx="100" cy="84" rx={c.wide ? 60 : 55} ry="51" fill={g} />
        {c.fluff && <path d="M66 46 Q72 24 88 34 Q100 16 112 34 Q128 24 134 46 Q124 60 100 54 Q76 60 66 46z" fill={c.fluff} />}
        {c.mask && <path d="M100 58 Q66 60 50 96 Q64 134 100 134 Q136 134 150 96 Q134 60 100 58z" fill={c.mask} />}
        {c.patch && <ellipse cx="124" cy="74" rx="21" ry="23" fill={c.patch} />}
        {c.stripe && <path d="M100 34 v15 M84 37 l3 12 M116 37 l-3 12 M47 78 l13 3 M47 94 l13 -1 M153 78 l-13 3 M153 94 l-13 -1" fill="none" stroke={c.stripe} strokeWidth="6.5" strokeLinecap="round" />}
        {c.snout === 'muzzle' && <ellipse cx="100" cy="106" rx="25" ry="20" fill={c.belly} />}
        {c.discs && <><circle cx="78" cy="78" r="26" fill={c.discs} /><circle cx="122" cy="78" r="26" fill={c.discs} /></>}
        {c.spots && <g fill={c.spots} opacity="0.75"><circle cx="58" cy="62" r="7" /><circle cx="142" cy="66" r="6" /><circle cx="100" cy="44" r="6" /></g>}
        <Face mood={mood} eyeY={78} gap={c.gap || 23} r={c.eye || 11.5} iris={c.iris} mouthY={110} mouth={!bird} brow={c.brow || c.shade} />
        {c.snout === 'muzzle' && <><ellipse cx="100" cy="98" rx="9" ry="6.5" fill={c.nose || '#38202b'} /><ellipse cx="97" cy="96" rx="3" ry="1.8" fill="#fff" opacity="0.65" /></>}
        {c.snout === 'button' && <ellipse cx="100" cy="100" rx="6" ry="4.5" fill={c.nose || '#ff8fa3'} />}
        {c.snout === 'pig' && <><ellipse cx="100" cy="100" rx="14" ry="10" fill={c.nose} /><ellipse cx="95" cy="100" rx="2.6" ry="3.6" fill={c.shade} /><ellipse cx="105" cy="100" rx="2.6" ry="3.6" fill={c.shade} /></>}
        {c.snout === 'beak' && <path d="M88 92 Q100 84 112 92 Q108 112 100 116 Q92 112 88 92z" fill="#ffb020" />}
        {c.snout === 'bill' && <><path d="M76 98 Q100 84 124 98 Q122 114 100 114 Q78 114 76 98z" fill="#ff9d2e" /><path d="M80 103 Q100 111 120 103" className="aw-line" strokeWidth="2.5" opacity="0.45" /></>}
        {c.whiskers && <path d="M66 98 l-24 -5 M66 106 l-24 3 M134 98 l24 -5 M134 106 l24 3" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.4" strokeLinecap="round" />}
        {c.tooth && <path d="M95 118 h10 v9 q-5 3 -10 0z" fill="#fff" />}
        {c.hat && <Hat kind={c.hat} y={38} />}
      </g>
    </>
  );
}

const ring = (n, cx, cy, rIn, rOut) => {
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? rIn : rOut;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r].map(v => v.toFixed(1));
  });
  return pts;
};
const SPIKES = `M${ring(17, 100, 112, 70, 88).map(p => p.join(' ')).join('L')}z`;
const MANE = (() => {
  // scalloped edge: a quadratic bump over every pair of points
  const p = ring(13, 100, 84, 68, 90);
  let d = `M${p[1].join(' ')}`;
  for (let i = 2; i <= p.length; i += 2) d += `Q${p[i % p.length].join(' ')} ${p[(i + 1) % p.length].join(' ')}`;
  return `${d}z`;
})();

/* ── People ────────────────────────────────────────────────────────────── */

function HairBack({ p }) {
  switch (p.hair) {
    case 'long': return <path d="M48 78 Q46 26 100 26 Q154 26 152 78 Q164 132 146 158 Q128 164 122 140 L78 140 Q72 164 54 158 Q36 132 48 78z" fill={p.hairShade} />;
    case 'bob': return <path d="M46 82 Q42 26 100 26 Q158 26 154 82 Q158 122 136 126 L64 126 Q42 122 46 82z" fill={p.hairShade} />;
    case 'bun': return <><circle cx="100" cy="22" r="20" fill={p.hairShade} /><path d="M50 84 Q46 30 100 30 Q154 30 150 84 Q148 104 138 108 L62 108 Q52 104 50 84z" fill={p.hairShade} /></>;
    case 'curly': return <g fill={p.hairShade}>{[[52, 64], [50, 86], [58, 110], [148, 64], [150, 86], [142, 110], [68, 42], [132, 42], [100, 34]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="18" />)}</g>;
    default: return null;
  }
}

function HairFront({ p }) {
  switch (p.hair) {
    case 'short': return <path d="M51 78 Q44 28 98 29 Q156 26 149 78 Q142 60 128 56 Q106 62 88 48 Q74 62 60 60 Q54 66 51 78z" fill={p.hairFill} />;
    case 'spiky': return <path d="M50 78 Q42 54 54 42 Q56 24 78 32 Q88 12 104 28 Q124 14 130 34 Q152 36 150 78 Q142 58 124 60 Q104 48 84 60 Q62 56 50 78z" fill={p.hairFill} />;
    case 'bald': return <><circle cx="52" cy="78" r="13" fill={p.hairFill} /><circle cx="148" cy="78" r="13" fill={p.hairFill} /></>;
    case 'none': return null;
    default: return <path d="M50 82 Q46 28 100 28 Q154 28 150 82 Q142 54 104 50 Q92 68 58 66 Q52 70 50 82z" fill={p.hairFill} />;
  }
}

function Hat({ kind, y }) {
  const t = `translate(0 ${y - 38})`;
  switch (kind) {
    case 'crown': return <g transform={t}><path d="M66 42 L62 8 L82 24 L100 0 L118 24 L138 8 L134 42 Q100 52 66 42z" fill="#ffc83a" stroke="#e39a10" strokeWidth="2.5" strokeLinejoin="round" /><circle cx="100" cy="33" r="5.5" fill="#ef476f" /><circle cx="80" cy="33" r="4" fill="#3ec1ff" /><circle cx="120" cy="33" r="4" fill="#3ec1ff" /></g>;
    case 'tiara': return <g transform={t}><path d="M64 42 Q82 24 90 28 L100 8 L110 28 Q118 24 136 42 Q100 26 64 42z" fill="#e8f4ff" stroke="#9cc8ef" strokeWidth="2" /><circle cx="100" cy="23" r="5" fill="#ff8fc7" /></g>;
    case 'pirate': return <g transform={t}><path d="M34 46 Q42 2 100 2 Q158 2 166 46 Q100 24 34 46z" fill="#36224f" /><path d="M34 46 Q100 24 166 46" fill="none" stroke="#ffc83a" strokeWidth="6" strokeLinecap="round" /><circle cx="100" cy="20" r="8.5" fill="#fff" /><path d="M85 32 L115 32" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><path d="M150 20 Q184 -22 190 10 Q180 26 156 32z" fill="#ff5d73" /></g>;
    case 'feather': return <g transform={t}><path d="M48 46 Q56 10 112 6 Q150 10 156 44 Q102 28 48 46z" fill="#3a9d4c" /><path d="M128 18 Q152 -26 162 -14 Q160 8 138 24z" fill="#ff5d73" /></g>;
    case 'dwarf': return <g transform={t}><path d="M48 48 Q56 -2 122 -26 Q134 -18 126 -6 Q150 18 152 48 Q100 28 48 48z" fill="var(--hat, #ef5350)" /><path d="M46 50 Q100 28 154 50" fill="none" stroke="#fff6e6" strokeWidth="11" strokeLinecap="round" /></g>;
    case 'straw': return <g transform={t}><ellipse cx="100" cy="42" rx="74" ry="13" fill="#e9b94f" /><path d="M62 42 Q62 4 100 4 Q138 4 138 42 Q100 50 62 42z" fill="#f6cf72" /><path d="M62 36 Q100 46 138 36 L138 43 Q100 52 62 43z" fill="#d6554a" /></g>;
    case 'hood': return <path transform={t} d="M42 92 Q32 6 100 4 Q168 6 158 92 Q146 42 100 40 Q54 42 42 92z" fill="#4a3a63" />;
    case 'top': return <g transform={t}><ellipse cx="100" cy="38" rx="52" ry="9" fill="#2f2145" /><path d="M70 38 L66 -14 Q100 -22 134 -14 L130 38 Q100 46 70 38z" fill="#3b2a57" /><path d="M69 22 Q100 32 131 22 L130 34 Q100 43 70 34z" fill="#e0527a" /></g>;
    default: return null;
  }
}

function Person({ p, mood, pose, uid }) {
  const dress = `url(#${uid}d)`;
  const h = { ...p, hairFill: `url(#${uid}h)`, hairShade: p.hairShade || p.hairColor };
  return (
    <>
      <defs>
        <Fur id={`${uid}s`} light="#fff3e4" base={p.skin} shade={p.skinShade || '#e2a184'} />
        <Fur id={`${uid}d`} light={p.outfitLight} base={p.outfit} shade={p.outfitShade} />
        <Fur id={`${uid}h`} light={p.hairLight || p.hairColor} base={p.hairColor} shade={h.hairShade} />
      </defs>
      <ellipse cx="100" cy="211" rx="60" ry="8" fill="#2b1650" opacity="0.2" />
      {p.wings && <g className="aw-flap" opacity="0.85"><ellipse cx="50" cy="132" rx="38" ry="23" transform="rotate(28 50 132)" fill="#d9f4ff" /><ellipse cx="150" cy="132" rx="38" ry="23" transform="rotate(-28 150 132)" fill="#d9f4ff" /></g>}
      {p.cape && <path d="M66 126 Q40 180 44 206 L156 206 Q160 180 134 126z" fill={p.cape} />}
      <HairBack p={h} />
      {p.gown
        ? <path d="M78 124 Q100 116 122 124 Q126 148 146 180 Q160 202 154 208 Q100 220 46 208 Q40 202 54 180 Q74 148 78 124z" fill={dress} />
        : <>
            <path d="M78 176 L76 204 M122 176 L124 204" stroke={p.legs || '#5b4636'} strokeWidth="19" strokeLinecap="round" />
            <ellipse cx="73" cy="206" rx="17" ry="8.5" fill={p.boots || '#4a2f22'} /><ellipse cx="127" cy="206" rx="17" ry="8.5" fill={p.boots || '#4a2f22'} />
            <path d="M72 128 Q100 116 128 128 Q142 158 138 184 Q100 196 62 184 Q58 158 72 128z" fill={dress} />
          </>}
      {p.trim && <path d={p.gown ? 'M50 194 Q100 210 150 194' : 'M100 124 L100 188'} fill="none" stroke={p.trim} strokeWidth="6" strokeLinecap="round" />}
      {p.belt && <path d="M63 166 Q100 178 137 166" fill="none" stroke={p.belt} strokeWidth="9" />}
      {p.apron && <path d="M80 142 Q100 150 120 142 L130 194 Q100 204 70 194z" fill="#fffaf0" />}
      <Arms pose={pose} fill={p.skin} hand={p.skin} sleeve={p.outfit} />
      <g className={mood === 'sleep' ? 'aw-nod' : undefined}>
        <circle cx="51" cy="86" r="9" fill={p.skin} /><circle cx="149" cy="86" r="9" fill={p.skin} />
        <ellipse cx="100" cy="80" rx="50" ry="48" fill={`url(#${uid}s)`} />
        {p.beard && <path d="M52 92 Q58 100 78 98 Q100 90 122 98 Q142 100 148 92 Q150 140 100 152 Q50 140 52 92z" fill={p.beard} />}
        <HairFront p={h} />
        <Face mood={mood} eyeY={82} gap={20} r={10} iris={p.iris || '#4c79c9'} mouthY={106} brow={p.beard || p.hairColor} blush="#ff8d8d" />
        <ellipse cx="100" cy="97" rx={p.beard ? 8 : 4.5} ry={p.beard ? 6 : 3.5} fill="#e88d7a" opacity="0.8" />
        {p.moustache && <path d="M100 104 Q82 96 72 112 Q88 116 100 108 Q112 116 128 112 Q118 96 100 104z" fill={p.moustache} />}
        {p.hat && <Hat kind={p.hat} y={46} />}
        {p.bow && <g fill={p.bow}><path d="M100 34 L78 20 L78 46z" /><path d="M100 34 L122 20 L122 46z" /><circle cx="100" cy="34" r="7" /></g>}
      </g>
      {p.hook && <path d="M152 180 q0 14 12 14 q12 -2 9 -15" fill="none" stroke="#c9d3e2" strokeWidth="7" strokeLinecap="round" />}
    </>
  );
}
