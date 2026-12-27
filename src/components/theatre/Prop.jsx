import { memo } from 'react';

/**
 * Scenery and objects for the storybook theatre, each drawn in a 100×100 box.
 * `Prop` renders one by name; `tint` recolours the ones that take a colour.
 */
const line = (d, stroke, w = 5, extra) => <path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
const STAR = 'M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36z';
const HEART = 'M50 88 C14 62 6 42 10 27 C16 8 42 8 50 28 C58 8 84 8 90 27 C94 42 86 62 50 88z';
const SPARK = 'M50 4 Q54 44 96 50 Q54 56 50 96 Q46 56 4 50 Q46 44 50 4z';
const DROP = 'M50 8 Q84 54 78 70 Q70 94 50 94 Q30 94 22 70 Q16 54 50 8z';

const petals = (n, r, len, fill) => Array.from({ length: n }, (_, i) => (
  <ellipse key={i} cx="50" cy={50 - r} rx={len * 0.62} ry={len} fill={fill} transform={`rotate(${(i * 360) / n} 50 50)`} />
));

const flower = (petal = '#ff8fb8', x = 0, y = 0, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="aw-sway">
    {line('M50 54 Q54 80 50 98', '#4f9a45', 6)}
    <path d="M52 82 Q72 66 80 76 Q70 92 52 88z" fill="#66b553" />
    <g transform="translate(0 -14)">{petals(6, 19, 15, petal)}<circle cx="50" cy="50" r="11" fill="#ffd23f" /><circle cx="47" cy="47" r="4" fill="#fff3b0" /></g>
  </g></g>
);

const tree = (a = '#8fcf5f', b = '#5da53f', c = '#3c7a34') => (
  <>
    <path d="M42 98 Q47 74 44 56 L58 56 Q55 74 62 98z" fill="#8a5a38" /><path d="M52 98 Q55 74 54 56 L58 56 Q55 74 62 98z" fill="#6a4029" />
    <g className="aw-sway"><circle cx="30" cy="46" r="21" fill={c} /><circle cx="70" cy="47" r="21" fill={c} /><circle cx="50" cy="28" r="26" fill={b} /><circle cx="42" cy="42" r="20" fill={b} /><ellipse cx="42" cy="20" rx="15" ry="11" fill={a} opacity="0.8" /></g>
  </>
);

const burst = (text, fill = '#ffd23f', ink = '#a83232') => (
  <>
    <path d="M50 2 L60 18 L78 8 L78 28 L98 32 L86 48 L98 66 L78 68 L76 90 L60 78 L48 98 L38 78 L20 88 L20 68 L2 62 L14 48 L2 30 L22 28 L24 8 L40 18z" fill={fill} stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
    <text x="50" y="58" textAnchor="middle" fontFamily='"Fredoka One"' fontSize={text.length > 4 ? 20 : 26} fill={ink}>{text}</text>
  </>
);

const jar = (fill) => (
  <>
    <rect x="20" y="22" width="60" height="72" rx="16" fill="#eaf6ff" opacity="0.9" />
    <path d="M24 46 Q50 38 76 46 L76 78 Q76 90 64 90 L36 90 Q24 90 24 78z" fill={fill} />
    <rect x="24" y="10" width="52" height="16" rx="6" fill="#c98f5c" /><path d="M31 34 L31 76" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
  </>
);

const bee = (x, y, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="aw-bob">
    <g className="aw-flap"><ellipse cx="-6" cy="-15" rx="9" ry="13" fill="#e4f6ff" transform="rotate(-24 -6 -15)" /><ellipse cx="9" cy="-15" rx="9" ry="13" fill="#e4f6ff" transform="rotate(18 9 -15)" /></g>
    <ellipse rx="21" ry="15" fill="#ffc92e" /><path d="M-6 -14 Q-2 0 -6 14 M6 -14 Q10 0 6 13" stroke="#4a2a28" strokeWidth="6" fill="none" />
    <circle cx="-14" cy="-3" r="3" fill="#2a1626" /><path d="M-19 4 q4 4 8 1" stroke="#2a1626" strokeWidth="2" fill="none" strokeLinecap="round" />
  </g></g>
);

const wave = (y, fill) => <path d={`M0 ${y} Q12 ${y - 12} 25 ${y} T50 ${y} T75 ${y} T100 ${y} V100 H0z`} fill={fill} />;

const house = (wall, roof) => (
  <>
    <rect x="18" y="44" width="64" height="50" rx="5" fill={wall} /><path d="M8 50 L50 12 L92 50 Q84 54 78 48 L50 24 L22 48 Q14 54 8 50z" fill={roof} /><path d="M22 48 L50 24 L78 48z" fill={wall} />
    <path d="M41 94 V72 Q41 62 50 62 Q59 62 59 72 V94z" fill="#8a4f30" /><circle cx="55" cy="80" r="2" fill="#ffd23f" />
    <rect x="24" y="60" width="13" height="13" rx="3" fill="#ffe89a" /><rect x="63" y="60" width="13" height="13" rx="3" fill="#ffe89a" /><circle cx="50" cy="44" r="6" fill="#ffe89a" />
  </>
);

const bird = (body = '#5ab4f0', belly = '#dff3ff') => (
  <g className="aw-bob"><ellipse cx="50" cy="54" rx="32" ry="28" fill={body} /><ellipse cx="44" cy="62" rx="19" ry="17" fill={belly} /><path className="aw-flap" d="M56 48 Q86 34 92 58 Q74 74 58 62z" fill={body} stroke="#fff" strokeOpacity="0.35" strokeWidth="3" /><path d="M20 50 L4 56 L21 62z" fill="#ffab2e" /><circle cx="36" cy="44" r="6" fill="#fff" /><circle cx="35" cy="45" r="3.6" fill="#2a1626" />{line('M44 81 V92 M56 81 V92', '#ffab2e', 4)}</g>
);

const note = (x, y, s, c) => <g transform={`translate(${x} ${y}) scale(${s})`}><g className="aw-bob"><ellipse cx="0" cy="0" rx="12" ry="9" fill={c} transform="rotate(-18)" />{line('M10 -3 V-46 Q24 -42 28 -26', c, 6)}</g></g>;
const spark = (x, y, s, c = '#ffd84d') => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}><path d={SPARK} fill={c} className="aw-twinkle" /></g>;

const P = {
  sun: () => <><g className="aw-spin">{Array.from({ length: 10 }, (_, i) => <path key={i} d="M44 4 L50 -8 L56 4z" transform={`rotate(${i * 36} 50 50) translate(0 8)`} fill="#ffc23a" />)}</g><circle cx="50" cy="50" r="31" fill="#ffd84d" /><circle cx="42" cy="41" r="17" fill="#fff0a5" opacity="0.7" /><circle cx="40" cy="48" r="3.6" fill="#8a4f1d" /><circle cx="60" cy="48" r="3.6" fill="#8a4f1d" />{line('M41 57 Q50 66 59 57', '#8a4f1d', 3.5)}</>,
  moon: () => <><path d="M64 8 A44 44 0 1 0 92 66 A36 36 0 0 1 64 8z" fill="#ffeaa0" /><circle cx="40" cy="42" r="5" fill="#f2d272" /><circle cx="52" cy="72" r="7" fill="#f2d272" /></>,
  star: (c = '#ffd23f') => <g className="aw-twinkle"><path d={STAR} fill={c} stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><circle cx="42" cy="50" r="3" fill="#8a4f1d" /><circle cx="58" cy="50" r="3" fill="#8a4f1d" />{line('M43 57 Q50 63 57 57', '#8a4f1d', 3)}</g>,
  heart: (c = '#ff5d86') => <g className="aw-beat"><path d={HEART} fill={c} /><ellipse cx="29" cy="30" rx="9" ry="6" fill="#fff" opacity="0.6" transform="rotate(-32 29 30)" /></g>,
  hearts: () => <><g transform="translate(20 26) scale(.6)"><path d={HEART} fill="#ff5d86" /></g><g transform="translate(0 4) scale(.34)"><path d={HEART} fill="#ff9ec0" /></g><g transform="translate(66 0) scale(.36)"><path d={HEART} fill="#ff9ec0" /></g></>,
  sparkle: (c) => <>{spark(20, 18, 0.62, c)}{spark(0, 0, 0.3, '#fff')}{spark(68, 62, 0.32, '#fff')}</>,
  cloud: (c = '#fff') => <g className="aw-drift" fill={c}><ellipse cx="50" cy="62" rx="46" ry="19" /><circle cx="34" cy="48" r="20" /><circle cx="60" cy="42" r="25" /></g>,
  rainCloud: () => <><g fill="#8ea3c9"><ellipse cx="50" cy="46" rx="46" ry="17" /><circle cx="34" cy="34" r="18" /><circle cx="60" cy="28" r="22" /></g>{line('M26 70 l-4 14 M44 72 l-4 14 M62 70 l-4 14 M78 72 l-4 14', '#6cc5ff', 5, { className: 'aw-bob' })}</>,
  rainbow: () => <>{['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#b197fc'].map((c, i) => <path key={c} d={`M${4 + i * 6} 78 A${46 - i * 6} ${46 - i * 6} 0 0 1 ${96 - i * 6} 78`} fill="none" stroke={c} strokeWidth="6.4" />)}<g fill="#fff"><ellipse cx="16" cy="80" rx="17" ry="10" /><ellipse cx="84" cy="80" rx="17" ry="10" /></g></>,
  flower: (c) => flower(c),
  flowers: () => <>{flower('#ff8fb8', -12, 22, 0.66)}{flower('#ffb84d', 44, 22, 0.66)}{flower('#a98bf5', 12, 0, 0.8)}</>,
  tree: () => tree(),
  darkTrees: () => <><g transform="translate(-14 12) scale(.88)">{tree('#5f7fa3', '#3f5d85', '#2b4066')}</g><g transform="translate(32 0)">{tree('#6a8ab0', '#486a94', '#304a75')}</g></>,
  bareTree: () => <>{line('M50 98 Q46 68 52 42 M50 66 Q30 52 24 30 M52 56 Q72 44 78 22 M51 44 Q46 26 40 14 M28 40 L14 34 M72 38 L88 38 M53 36 L62 14', '#7d6a86', 7)}<g fill="#fff"><ellipse cx="24" cy="29" rx="10" ry="4" /><ellipse cx="78" cy="21" rx="10" ry="4" /><ellipse cx="50" cy="97" rx="30" ry="7" /></g></>,
  butterfly: () => <g className="aw-bob"><g className="aw-flap"><path d="M48 50 Q14 6 8 32 Q8 54 46 54z" fill="#ff8fd0" /><path d="M52 50 Q86 6 92 32 Q92 54 54 54z" fill="#ff8fd0" /><path d="M47 54 Q14 60 24 84 Q42 88 49 58z" fill="#ffc14d" /><path d="M53 54 Q86 60 76 84 Q58 88 51 58z" fill="#ffc14d" /></g><ellipse cx="50" cy="54" rx="4.5" ry="21" fill="#4b2b56" />{line('M49 34 Q42 20 34 20 M51 34 Q58 20 66 20', '#4b2b56', 3)}</g>,
  dragonfly: () => <g className="aw-bob"><g className="aw-flap" fill="#dff8ff" opacity="0.9"><ellipse cx="28" cy="34" rx="26" ry="9" transform="rotate(16 28 34)" /><ellipse cx="72" cy="34" rx="26" ry="9" transform="rotate(-16 72 34)" /></g><path d="M50 26 L54 90 L46 90z" fill="#35b5a5" /><circle cx="50" cy="24" r="10" fill="#35b5a5" /><circle cx="46" cy="22" r="3" fill="#2a1626" /><circle cx="54" cy="22" r="3" fill="#2a1626" /></g>,
  bird: () => bird(),
  robin: () => bird('#a9764c', '#ff7a5c'),
  parrot: () => bird('#f0524f', '#ffd84d'),
  leaf: () => <g className="aw-sway"><path d="M12 84 Q6 28 88 12 Q90 84 12 84z" fill="#74c15a" />{line('M14 84 Q46 56 74 26 M40 60 L42 38 M52 48 L74 50', '#4a8f3c', 4)}</g>,
  mushroom: () => <><path d="M38 52 Q34 90 40 94 H60 Q66 90 62 52z" fill="#fff0dc" /><path d="M8 56 Q12 14 50 14 Q88 14 92 56 Q50 70 8 56z" fill="#ef5b52" /><g fill="#fff"><circle cx="34" cy="36" r="7" /><circle cx="60" cy="28" r="6" /><circle cx="70" cy="48" r="7" /><circle cx="46" cy="54" r="4" /></g></>,
  grapes: () => <g className="aw-sway">{line('M50 2 V20', '#6b8e3a', 6)}<path d="M50 16 Q76 -2 90 14 Q78 32 52 24z" fill="#7cc152" />{[[30, 34], [50, 32], [70, 34], [22, 50], [40, 50], [60, 50], [78, 50], [32, 66], [50, 67], [68, 66], [41, 82], [59, 82], [50, 94]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="11" fill="#8a4fc7" /><circle cx={x - 3} cy={y - 4} r="3.4" fill="#d3aef5" /></g>)}</g>,
  vine: () => <>{line('M8 4 Q40 20 50 50 Q60 80 92 96', '#6b8e3a', 6)}<path d="M36 26 Q26 50 10 42 Q12 24 36 26z M64 68 Q78 46 92 56 Q88 74 64 68z" fill="#7cc152" /></>,
  anthill: () => <><path d="M4 96 Q24 26 50 22 Q76 26 96 96z" fill="#c98d54" /><path d="M50 22 Q76 26 96 96 H64 Q66 50 50 22z" fill="#a56d3b" /><path d="M36 96 V80 Q38 66 50 66 Q62 66 64 80 V96z" fill="#4f2f20" /><g fill="#e7b57c"><circle cx="34" cy="58" r="4" /><circle cx="46" cy="44" r="3" /><circle cx="26" cy="78" r="4" /></g></>,
  crumb: () => <><path d="M14 66 Q10 32 46 24 Q86 22 88 58 Q84 84 50 84 Q22 86 14 66z" fill="#eab566" /><path d="M24 52 Q30 34 52 34" stroke="#ffe0a3" strokeWidth="7" fill="none" strokeLinecap="round" /></>,
  berry: () => <>{line('M50 34 Q52 14 68 8', '#5d8f3d', 5)}<path d="M52 24 Q72 10 88 24 Q72 38 52 28z" fill="#7cc152" /><circle cx="36" cy="60" r="23" fill="#e63d5c" /><circle cx="66" cy="66" r="21" fill="#c92a4b" /><circle cx="28" cy="52" r="6" fill="#ffb3c1" /><circle cx="59" cy="59" r="5" fill="#ffb3c1" /></>,
  seed: () => <><ellipse cx="36" cy="58" rx="14" ry="24" fill="#d9a55a" transform="rotate(-24 36 58)" /><ellipse cx="64" cy="58" rx="14" ry="24" fill="#c48b40" transform="rotate(20 64 58)" /><ellipse cx="33" cy="50" rx="4" ry="9" fill="#ffe0a3" transform="rotate(-24 33 50)" /></>,
  feast: () => <><ellipse cx="50" cy="82" rx="48" ry="13" fill="#fff" /><ellipse cx="50" cy="79" rx="38" ry="8" fill="#e8ddf0" /><circle cx="28" cy="62" r="17" fill="#e63d5c" /><path d="M42 74 L78 74 L72 40z" fill="#ffd23f" /><circle cx="66" cy="62" r="4" fill="#eab32c" /><circle cx="50" cy="56" r="13" fill="#8a4fc7" /><circle cx="78" cy="68" r="10" fill="#74c15a" /></>,
  cheese: () => <><path d="M6 66 L78 22 Q94 34 94 54 L94 66z" fill="#ffe066" /><path d="M6 66 H94 V88 H6z" fill="#ffc62e" /><g fill="#e8a416"><circle cx="30" cy="76" r="6" /><circle cx="66" cy="78" r="7" /><ellipse cx="68" cy="50" rx="8" ry="5" /></g></>,
  cake: () => <><ellipse cx="50" cy="90" rx="46" ry="8" fill="#fff" /><path d="M14 54 V84 Q50 98 86 84 V54z" fill="#ff9ec0" /><ellipse cx="50" cy="54" rx="36" ry="12" fill="#fff" /><path d="M14 54 Q18 74 26 62 Q34 80 42 65 Q50 82 58 65 Q66 80 74 62 Q82 74 86 54z" fill="#fff" />{line('M50 48 V28', '#6cc5ff', 6)}<path className="aw-flame" d="M50 28 Q40 18 50 6 Q60 18 50 28z" fill="#ffb020" /></>,
  chocolate: () => <><rect x="16" y="14" width="68" height="76" rx="8" fill="#7a4327" />{[22, 45].map(x => [22, 45, 68].map(y => <rect key={`${x}${y}`} x={x + 2} y={y} width="28" height="17" rx="4" fill="#9c5c38" />))}</>,
  carrot: () => <><path d="M50 98 Q22 54 32 34 Q50 24 68 34 Q78 54 50 98z" fill="#ff9238" /><path d="M44 32 Q26 14 34 4 Q46 10 48 26 Q48 4 58 2 Q62 14 54 28 Q66 10 76 14 Q72 30 56 34z" fill="#5fb04a" />{line('M38 50 H50 M46 66 H58', '#d9701c', 4)}</>,
  bone: () => <path d="M24 34 Q8 26 14 14 Q28 6 34 22 L78 66 Q94 72 86 86 Q72 94 66 78z M24 34 Q10 40 16 50 M66 78 Q60 92 50 86" fill="#fff8ec" stroke="#e3d3c4" strokeWidth="4" strokeLinejoin="round" />,
  apple: () => <>{line('M50 28 Q50 12 60 6', '#7a4e2c', 6)}<path d="M54 20 Q70 4 86 12 Q76 30 54 24z" fill="#7cc152" /><path d="M50 30 Q22 16 12 44 Q8 80 36 94 Q50 90 64 94 Q92 80 88 44 Q78 16 50 30z" fill="#e8324a" /><ellipse cx="28" cy="46" rx="7" ry="12" fill="#ffb3c1" opacity="0.85" transform="rotate(18 28 46)" /></>,
  acorn: () => <><path d="M20 46 Q22 92 50 98 Q78 92 80 46z" fill="#d49a55" /><path d="M12 46 Q14 18 50 18 Q86 18 88 46 Q50 58 12 46z" fill="#8a5a38" />{line('M50 18 V6', '#6a4029', 7)}</>,
  pumpkin: () => <>{line('M50 26 Q50 10 62 6', '#5f8f3d', 8)}<ellipse cx="24" cy="60" rx="20" ry="30" fill="#f08226" /><ellipse cx="76" cy="60" rx="20" ry="30" fill="#f08226" /><ellipse cx="50" cy="60" rx="24" ry="34" fill="#ff9f3d" /><ellipse cx="40" cy="44" rx="6" ry="13" fill="#ffd09a" opacity="0.8" /></>,
  notes: () => <>{note(24, 74, 1, '#7c5cf0')}{note(66, 60, 0.9, '#ff5d86')}</>,
  snow: () => <g fill="#fff">{[[16, 20, 8], [50, 12, 6], [84, 26, 8], [30, 48, 6], [66, 50, 9], [14, 76, 7], [46, 80, 8], [84, 80, 6]].map(([x, y, r]) => <circle key={`${x}${y}`} className="aw-bob" cx={x} cy={y} r={r} />)}</g>,
  snowflake: () => <g className="aw-spin">{[0, 60, 120].map(a => <g key={a} transform={`rotate(${a} 50 50)`}>{line('M50 8 V92 M50 22 L38 12 M50 22 L62 12 M50 78 L38 88 M50 78 L62 88', '#fff', 6)}</g>)}</g>,
  snail: () => <><path d="M8 86 Q14 70 40 72 H76 Q92 70 88 44 Q100 48 96 74 Q92 90 74 90 H14z" fill="#f0cf9f" /><circle cx="44" cy="56" r="27" fill="#d1774e" /><circle cx="44" cy="56" r="17" fill="#eb9b6e" /><circle cx="44" cy="56" r="7" fill="#d1774e" />{line('M86 46 L80 30 M92 48 L96 32', '#c99f6c', 4)}<circle cx="88" cy="58" r="3" fill="#2a1626" /></>,
  ladybird: () => <><circle cx="50" cy="24" r="16" fill="#33203a" /><path d="M12 62 Q14 24 50 24 Q86 24 88 62 Q80 92 50 92 Q20 92 12 62z" fill="#e83a4a" />{line('M50 26 V90', '#33203a', 5)}<g fill="#33203a"><circle cx="30" cy="50" r="7" /><circle cx="70" cy="50" r="7" /><circle cx="34" cy="74" r="6" /><circle cx="66" cy="74" r="6" /></g><circle cx="43" cy="18" r="4" fill="#fff" /><circle cx="57" cy="18" r="4" fill="#fff" /></>,
  frog: () => <><ellipse cx="50" cy="66" rx="40" ry="28" fill="#6cc24a" /><circle cx="28" cy="34" r="15" fill="#6cc24a" /><circle cx="72" cy="34" r="15" fill="#6cc24a" /><circle cx="28" cy="32" r="9" fill="#fff" /><circle cx="72" cy="32" r="9" fill="#fff" /><circle cx="30" cy="33" r="5" fill="#2a1626" /><circle cx="70" cy="33" r="5" fill="#2a1626" />{line('M28 66 Q50 84 72 66', '#2f7a2c', 5)}</>,
  bee: () => bee(50, 56, 1.6),
  bees: () => <>{bee(26, 34, 0.8)}{bee(70, 26, 0.75)}{bee(52, 74, 0.95)}</>,
  honeyPot: () => <><path d="M16 38 Q6 84 28 94 H72 Q94 84 84 38z" fill="#d1774e" /><path d="M12 30 H88 V42 H12z" fill="#eb9b6e" /><path d="M20 24 Q50 12 80 24 V46 Q74 62 68 46 Q62 40 58 52 Q52 70 46 50 Q40 40 36 48 Q28 58 20 42z" fill="#ffc22e" /><path d="M30 26 Q44 20 56 22" stroke="#fff0a5" strokeWidth="6" fill="none" strokeLinecap="round" /></>,
  honeyJars: () => <><g transform="translate(-6 30) scale(.62)">{P.honeyPot()}</g><g transform="translate(44 30) scale(.62)">{P.honeyPot()}</g><g transform="translate(24 2) scale(.52)">{P.honeyPot()}</g></>,
  honeyDrip: () => <path d="M10 10 H90 Q90 36 78 34 Q70 32 70 56 Q68 88 58 60 Q56 34 46 40 Q38 44 36 64 Q28 80 24 48 Q22 30 10 30z" fill="#ffc22e" />,
  beeTree: () => <>{tree()}<ellipse cx="66" cy="54" rx="15" ry="18" fill="#eab032" />{line('M53 48 H79 M52 56 H80 M55 64 H77', '#b97c16', 3)}<circle cx="66" cy="59" r="4.5" fill="#4a2a28" /></>,
  house: () => house('#ffe9c7', '#d6554a'),
  cottage: () => house('#fff0d6', '#a4683f'),
  door: () => <><path d="M16 98 V36 Q18 4 50 4 Q82 4 84 36 V98z" fill="#8a5a38" /><path d="M25 98 V40 Q28 14 50 14 Q72 14 75 40 V98z" fill="#c4703f" />{line('M42 18 V96 M58 18 V96', '#a4562c', 3)}<circle cx="66" cy="60" r="5" fill="#ffd23f" /></>,
  hole: () => <><path d="M6 96 Q8 20 50 16 Q92 20 94 96z" fill="#8a5a38" /><path d="M20 96 Q22 36 50 32 Q78 36 80 96z" fill="#3a2230" /><path d="M20 96 Q22 60 50 58 Q78 60 80 96z" fill="#ffcf70" opacity="0.55" /></>,
  chimney: () => <><g className="aw-drift" fill="#fff" opacity="0.85"><circle cx="56" cy="30" r="12" /><circle cx="68" cy="14" r="9" /></g><rect x="34" y="50" width="32" height="46" fill="#b5533c" /><rect x="28" y="42" width="44" height="12" rx="3" fill="#8f3b2a" /></>,
  castle: () => <><rect x="24" y="44" width="52" height="54" fill="#efe2f7" /><rect x="8" y="34" width="22" height="64" rx="2" fill="#dccbee" /><rect x="70" y="34" width="22" height="64" rx="2" fill="#dccbee" /><rect x="38" y="22" width="24" height="40" fill="#f8effd" /><path d="M4 36 L19 8 L34 36z M66 36 L81 8 L96 36z M33 24 L50 -8 L67 24z" fill="#8a6be0" /><path d="M40 98 V76 Q40 64 50 64 Q60 64 60 76 V98z" fill="#7a4e8f" /><g fill="#ffe089"><rect x="15" y="48" width="8" height="13" rx="4" /><rect x="77" y="48" width="8" height="13" rx="4" /><rect x="46" y="34" width="8" height="13" rx="4" /></g>{line('M50 -8 V-20', '#7a4e8f', 2)}<path d="M50 -20 L66 -15 L50 -10z" fill="#ff5d86" /></>,
  ship: () => <g className="aw-rock">{line('M50 66 V4', '#7a4e2c', 5)}<path d="M52 8 Q88 26 84 58 L52 58z" fill="#fff6e6" /><path d="M47 16 Q18 32 20 58 L47 58z" fill="#fbe3c4" /><path d="M52 24 Q78 32 80 40 L52 40z" fill="#ef6a5b" /><path d="M2 64 H98 Q92 96 72 98 H26 Q8 94 2 64z" fill="#a4683f" /><path d="M2 64 H98 L96 73 H4z" fill="#d59a5c" /><g fill="#ffd84d"><circle cx="28" cy="84" r="5" /><circle cx="50" cy="85" r="5" /><circle cx="72" cy="84" r="5" /></g></g>,
  flag: () => <>{line('M18 6 V98', '#7a4e2c', 6)}<path className="aw-sway" d="M21 10 Q46 0 62 14 Q78 24 94 14 V56 Q78 66 60 56 Q44 46 21 56z" fill="#36224f" /><circle cx="56" cy="32" r="9" fill="#fff" />{line('M42 46 L70 46', '#fff', 4)}</>,
  water: () => <g className="aw-drift">{wave(30, '#7fd4f5')}{wave(52, '#46b0e6')}{wave(74, '#2b8bcb')}</g>,
  fish: () => <g className="aw-bob"><path d="M64 50 L96 24 Q88 50 96 76z" fill="#ff8a3d" /><ellipse cx="42" cy="50" rx="36" ry="25" fill="#ffab52" /><path d="M42 26 Q52 50 42 74" stroke="#fff" strokeWidth="7" fill="none" /><circle cx="24" cy="43" r="7" fill="#fff" /><circle cx="23" cy="44" r="4" fill="#2a1626" /></g>,
  sword: () => <g transform="rotate(38 50 50)"><path d="M44 4 Q50 -6 56 4 V64 H44z" fill="#e4ecf7" /><path d="M50 -2 V64 H56 V4z" fill="#b9c7dc" /><rect x="30" y="62" width="40" height="8" rx="4" fill="#ffc83a" /><rect x="45" y="70" width="10" height="24" rx="5" fill="#8a4f30" /></g>,
  swords: () => <><g transform="rotate(38 50 50)">{line('M50 0 V66', '#d6e1f0', 9)}{line('M34 68 H66', '#ffc83a', 8)}{line('M50 74 V92', '#8a4f30', 9)}</g><g transform="rotate(-38 50 50)">{line('M50 0 V66', '#eef4fc', 9)}{line('M34 68 H66', '#ffc83a', 8)}{line('M50 74 V92', '#8a4f30', 9)}</g></>,
  map: () => <><path d="M4 18 L34 8 L66 18 L96 8 V82 L66 92 L34 82 L4 92z" fill="#f6dfa8" /><path d="M34 8 V82 L4 92 V18z M66 18 V92 L96 82 V8z" fill="#e6c27c" opacity="0.6" />{line('M16 72 Q26 48 42 58 Q58 68 66 44', '#b5533c', 4, { strokeDasharray: '7 8' })}{line('M66 26 L82 42 M82 26 L66 42', '#e03e3e', 7)}<path d="M18 34 l8 -12 l8 12z" fill="#74a05a" /></>,
  xMark: () => line('M20 20 L80 80 M80 20 L20 80', '#e03e3e', 17),
  compass: () => <><circle cx="50" cy="50" r="44" fill="#d59a3a" /><circle cx="50" cy="50" r="34" fill="#fff8e6" /><path d="M50 20 L60 50 L50 80 L40 50z" fill="#c9d3e2" /><path className="aw-sway" d="M50 20 L60 50 H40z" fill="#e8485a" /><circle cx="50" cy="50" r="5" fill="#5b3b26" /></>,
  gem: () => <><path d="M24 16 H76 L96 42 L50 94 L4 42z" fill="#5fd0f0" /><path d="M24 16 L36 42 L50 16 L64 42 L76 16 L96 42 H4z" fill="#b8f0ff" /><path d="M36 42 H64 L50 94z" fill="#3aaed8" /></>,
  clock: () => <><circle cx="50" cy="52" r="45" fill="#d59a3a" /><circle cx="50" cy="52" r="36" fill="#fffaf0" />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx="50" cy="22" r={i % 3 ? 1.8 : 3.4} fill="#6b4a2e" transform={`rotate(${i * 30} 50 52)`} />)}{line('M50 52 V28 M50 52 L45 34', '#36224f', 6)}<circle cx="50" cy="52" r="5" fill="#e8485a" /></>,
  splash: (c = '#6cc5ff') => <><ellipse cx="50" cy="84" rx="46" ry="13" fill={c} /><path d="M18 80 Q8 40 22 26 Q30 46 36 66 Q38 26 50 6 Q62 26 64 66 Q70 46 78 26 Q92 40 82 80z" fill={c} /><path d="M50 20 Q56 40 54 62" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7" /></>,
  puddle: (c = '#7fd4f5') => <><ellipse cx="50" cy="62" rx="48" ry="24" fill={c} /><ellipse cx="38" cy="54" rx="20" ry="7" fill="#fff" opacity="0.5" /></>,
  dust: () => <g fill="#fff3dc" opacity="0.9" className="aw-bob"><circle cx="26" cy="62" r="19" /><circle cx="52" cy="54" r="24" /><circle cx="78" cy="66" r="16" /></g>,
  trophy: () => <>{line('M26 22 Q4 20 10 40 Q16 54 32 54 M74 22 Q96 20 90 40 Q84 54 68 54', '#e3a21c', 7)}<path d="M24 10 H76 Q78 62 50 68 Q22 62 24 10z" fill="#ffcf3a" /><path d="M32 16 Q32 44 42 56" stroke="#fff3b0" strokeWidth="6" fill="none" strokeLinecap="round" /><rect x="44" y="66" width="12" height="16" fill="#e3a21c" /><rect x="28" y="80" width="44" height="14" rx="5" fill="#8a4f30" /></>,
  confetti: () => <>{[[12, 16, '#ff5d86'], [40, 6, '#ffd23f'], [74, 14, '#5ab4f0'], [90, 44, '#74c15a'], [20, 50, '#a98bf5'], [54, 40, '#ff9238'], [70, 72, '#ff5d86'], [34, 82, '#5ab4f0'], [8, 86, '#ffd23f']].map(([x, y, c], i) => <g key={i} transform={`rotate(${i * 41} ${x} ${y})`}><rect className="aw-bob" x={x} y={y} width="13" height="8" rx="2.5" fill={c} /></g>)}</>,
  signpost: () => <><rect x="45" y="20" width="10" height="78" rx="3" fill="#8a5a38" /><path d="M14 16 H78 L94 32 L78 48 H14 Q8 32 14 16z" fill="#d59a5c" />{line('M28 32 H68 M58 23 L68 32 L58 41', '#fff6e6', 6)}</>,
  finish: () => <>{line('M8 98 V6 M92 98 V6', '#d6554a', 7)}{Array.from({ length: 16 }, (_, i) => <rect key={i} x={10 + (i % 8) * 10} y={12 + (i > 7 ? 12 : 0)} width="10" height="12" fill={(i + (i > 7 ? 1 : 0)) % 2 ? '#2f2145' : '#fff'} />)}</>,
  startLine: () => <g transform="skewX(-20) translate(20 0)">{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i % 2 ? 50 : 34} y={Math.floor(i / 2) * 16} width="16" height="16" fill={(Math.floor(i / 2) + i) % 2 ? '#2f2145' : '#fff'} />)}</g>,
  path: () => <path d="M2 90 Q30 60 52 62 Q80 62 98 30 V58 Q82 84 56 84 Q36 84 22 98z" fill="#f3d9a5" opacity="0.85" />,
  net: () => <>{line('M10 16 Q50 -6 90 16 L98 90 Q50 104 2 90z', '#a87848', 6)}{line('M30 6 L20 96 M50 4 V98 M70 6 L80 96 M8 34 Q50 20 92 34 M6 56 Q50 44 94 56 M4 76 Q50 68 96 76', '#c79a63', 4)}</>,
  tornNet: () => <>{line('M10 16 Q30 2 44 8 M58 6 Q78 6 90 16 L98 90 Q50 104 2 90 L10 16', '#a87848', 6)}{line('M30 10 L20 96 M70 8 L80 96 M8 34 Q20 28 32 30 M92 34 Q80 28 68 32 M6 56 L28 52 M94 56 L72 50 M4 76 Q50 68 96 76', '#c79a63', 4)}</>,
  paw: () => <g fill="#f5b042"><ellipse cx="50" cy="66" rx="28" ry="23" /><ellipse cx="18" cy="42" rx="10" ry="13" /><ellipse cx="39" cy="27" rx="10" ry="14" /><ellipse cx="62" cy="27" rx="10" ry="14" /><ellipse cx="83" cy="42" rx="10" ry="13" /></g>,
  buildings: () => <>{[[2, 40, 22, '#e8743b'], [22, 14, 22, '#5a8fd6'], [42, 30, 20, '#e0527a'], [60, 4, 20, '#8d62bf'], [78, 34, 21, '#46ad95']].map(([x, y, w, c]) => <g key={x}><rect x={x} y={y} width={w} height={98 - y} rx="3" fill={c} />{Array.from({ length: Math.floor((90 - y) / 14) }, (_, i) => <g key={i} fill="#ffeaa0"><rect x={x + 4} y={y + 7 + i * 14} width="5" height="7" rx="1.5" /><rect x={x + w - 9} y={y + 7 + i * 14} width="5" height="7" rx="1.5" /></g>)}</g>)}</>,
  car: () => <g className="aw-rock"><path d="M20 48 Q28 22 50 22 Q74 22 80 48z" fill="#b8ecff" /><path d="M4 74 Q4 50 20 48 H82 Q98 50 98 74z" fill="#ef5350" /><path d="M50 24 V48" stroke="#ef5350" strokeWidth="5" /><circle cx="26" cy="76" r="13" fill="#33203a" /><circle cx="76" cy="76" r="13" fill="#33203a" /><circle cx="26" cy="76" r="5" fill="#e4ecf7" /><circle cx="76" cy="76" r="5" fill="#e4ecf7" /><circle cx="93" cy="62" r="4" fill="#ffe89a" /></g>,
  lamp: () => <><circle cx="50" cy="20" r="26" fill="#ffe89a" opacity="0.35" />{line('M50 98 V34', '#4a3a63', 7)}<path d="M36 12 H64 L58 36 H42z" fill="#ffe89a" stroke="#4a3a63" strokeWidth="4" /><path d="M32 12 L50 0 L68 12z" fill="#4a3a63" /></>,
  suitcase: () => <>{line('M36 28 V16 H64 V28', '#7a4327', 7)}<rect x="8" y="28" width="84" height="60" rx="10" fill="#c4703f" /><path d="M24 28 V88 M76 28 V88" stroke="#7a4327" strokeWidth="8" /><circle cx="50" cy="56" r="11" fill="#ffd23f" /></>,
  letter: () => <><rect x="4" y="18" width="92" height="66" rx="7" fill="#fff8ea" /><path d="M4 22 L50 58 L96 22" fill="#f6e3c0" stroke="#e0c08a" strokeWidth="4" strokeLinejoin="round" /><circle cx="50" cy="58" r="13" fill="#e8485a" /><g transform="translate(43 51) scale(.14)"><path d={HEART} fill="#fff" /></g></>,
  crown: () => <><path d="M10 84 L4 26 L30 48 L50 10 L70 48 L96 26 L90 84z" fill="#ffc83a" stroke="#e39a10" strokeWidth="4" strokeLinejoin="round" /><circle cx="50" cy="66" r="8" fill="#ef476f" /><circle cx="26" cy="68" r="5" fill="#3ec1ff" /><circle cx="74" cy="68" r="5" fill="#3ec1ff" /></>,
  trumpet: () => <g transform="rotate(-18 50 50)"><path d="M6 46 H60 Q78 44 92 22 V78 Q78 56 60 54 H6z" fill="#ffc83a" /><path d="M24 54 V74 H44 V54" fill="none" stroke="#e39a10" strokeWidth="7" /><circle cx="6" cy="50" r="7" fill="#e39a10" /></g>,
  broom: () => <g transform="rotate(28 50 50)">{line('M50 -4 V60', '#a4683f', 7)}<path d="M34 58 H66 L74 98 H26z" fill="#eab84e" />{line('M36 66 H64', '#c43b4e', 6)}{line('M42 76 L38 96 M50 76 V96 M58 76 L62 96', '#c08d2a', 3)}</g>,
  window: () => <><rect x="8" y="6" width="84" height="86" rx="10" fill="#fff8ea" /><rect x="16" y="14" width="68" height="70" rx="5" fill="#3b4f9c" /><circle cx="66" cy="34" r="10" fill="#ffeaa0" /><g fill="#fff"><circle cx="30" cy="28" r="2.5" /><circle cx="40" cy="62" r="2" /><circle cx="70" cy="66" r="2.5" /></g>{line('M50 14 V84 M16 49 H84', '#fff8ea', 6)}</>,
  wand: () => <g transform="rotate(28 50 50)">{line('M50 40 V98', '#fff', 7)}<g transform="translate(18 -10) scale(.64)"><path className="aw-twinkle" d={STAR} fill="#ffd84d" stroke="#fff" strokeWidth="5" strokeLinejoin="round" /></g></g>,
  coach: () => <g className="aw-rock">{line('M26 70 Q50 92 74 70', '#e3a21c', 5)}<ellipse cx="50" cy="44" rx="40" ry="34" fill="#ffcf3a" /><path d="M50 10 Q26 22 26 44 Q26 68 50 78 Q74 68 74 44 Q74 22 50 10z" fill="#ffe27a" /><rect x="36" y="30" width="28" height="26" rx="10" fill="#8ecbff" /><path d="M50 10 Q44 0 54 -8" stroke="#74a05a" strokeWidth="6" fill="none" strokeLinecap="round" />{[22, 78].map(x => <g key={x}><circle cx={x} cy="82" r="15" fill="none" stroke="#e3a21c" strokeWidth="5" />{line(`M${x} 68 V96 M${x - 14} 82 H${x + 14}`, '#e3a21c', 3)}</g>)}</g>,
  slipper: () => <><path d="M6 34 Q24 30 36 48 Q56 66 88 66 Q98 68 96 78 H40 Q26 76 20 62 L18 86 H8z" fill="#d6f1ff" stroke="#8fcdf2" strokeWidth="4" strokeLinejoin="round" /><g transform="translate(58 46) scale(.24)">{P.heart('#ff8fc7')}</g>{spark(66, 14, 0.24, '#fff')}</>,
  cushion: () => <><path d="M4 58 Q50 40 96 58 Q90 76 96 92 Q50 100 4 92 Q10 76 4 58z" fill="#d13b6a" /><g transform="translate(18 4) scale(.64)">{P.slipper()}</g></>,
  stairs: () => <>{[0, 1, 2, 3, 4].map(i => <g key={i}><rect x={i * 12} y={78 - i * 18} width={100 - i * 12} height="20" fill={i % 2 ? '#e8ddf5' : '#f6effc'} /><rect x={i * 12} y={78 - i * 18} width={100 - i * 12} height="4" fill="#e0527a" opacity="0.55" /></g>)}</>,
  chandelier: () => <>{line('M50 0 V26 M12 48 Q30 72 50 50 Q70 72 88 48 M50 26 V60', '#e3a21c', 5)}{[12, 31, 50, 69, 88].map((x, i) => <g key={x}><rect x={x - 4} y={i % 2 ? 40 : 30} width="8" height="16" rx="2" fill="#fff" /><path className="aw-flame" d={`M${x} ${i % 2 ? 40 : 30} q-8 -9 0 -18 q8 9 0 18z`} fill="#ffb020" /></g>)}<g fill="#cbeeff"><circle cx="30" cy="76" r="5" /><circle cx="50" cy="72" r="6" /><circle cx="70" cy="76" r="5" /></g></>,
  mirror: () => <><ellipse cx="50" cy="48" rx="38" ry="46" fill="#ffc83a" /><ellipse cx="50" cy="48" rx="29" ry="37" fill="#b8e6ff" /><path d="M36 26 Q30 44 34 60 M46 22 Q42 32 42 40" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" /><circle cx="42" cy="50" r="3.4" fill="#5b4c9a" /><circle cx="60" cy="50" r="3.4" fill="#5b4c9a" />{line('M43 62 Q51 69 59 62', '#5b4c9a', 3.4)}</>,
  candle: () => <><circle cx="50" cy="24" r="30" fill="#ffe89a" opacity="0.4" /><rect x="38" y="42" width="24" height="46" rx="5" fill="#fffaf0" /><path className="aw-flame" d="M50 42 Q34 24 50 4 Q66 24 50 42z" fill="#ffab2e" /><path className="aw-flame" d="M50 40 Q43 30 50 18 Q57 30 50 40z" fill="#fff0a5" /><ellipse cx="50" cy="90" rx="30" ry="8" fill="#d59a3a" /></>,
  flame: () => <g className="aw-flame"><path d="M50 2 Q84 38 80 66 Q76 96 50 98 Q24 96 20 66 Q20 48 34 34 Q38 50 46 48 Q36 24 50 2z" fill="#ff7a2e" /><path d="M50 44 Q66 62 64 76 Q60 94 50 94 Q38 94 36 76 Q38 60 50 44z" fill="#ffd84d" /></g>,
  jar: (c = '#ffd23f') => jar(c),
  swirl: (c = '#a98bf5') => <g className="aw-spin">{line('M50 50 Q60 38 68 50 Q70 70 48 72 Q24 68 26 44 Q32 16 60 18 Q92 26 90 58', c, 11)}</g>,
  tear: () => <g className="aw-bob"><path d={DROP} fill="#6cc5ff" /><ellipse cx="38" cy="66" rx="6" ry="11" fill="#fff" opacity="0.7" /></g>,
  block: (c = '#5ab4f0') => <><rect x="8" y="14" width="78" height="78" rx="12" fill={c} /><path d="M86 26 L96 18 V78 L86 90z" fill="#2b1650" opacity="0.22" /><rect x="18" y="24" width="58" height="58" rx="8" fill="#fff" opacity="0.32" /><g transform="translate(26 32) scale(.42)"><path d={STAR} fill="#fff" /></g></>,
  present: () => <><rect x="12" y="38" width="76" height="56" rx="7" fill="#ff5d86" /><rect x="6" y="28" width="88" height="18" rx="6" fill="#ff86a5" /><rect x="42" y="28" width="16" height="66" fill="#ffd84d" /><path d="M50 28 Q20 26 26 10 Q40 2 50 28 Q60 2 74 10 Q80 26 50 28z" fill="#ffd84d" stroke="#e3a21c" strokeWidth="3" /></>,
  thought: () => <><g fill="#fff"><ellipse cx="50" cy="40" rx="44" ry="28" /><circle cx="24" cy="34" r="20" /><circle cx="72" cy="30" r="22" /><circle cx="28" cy="78" r="8" /><circle cx="16" cy="92" r="5" /></g>{line('M36 34 Q36 22 48 22 Q60 24 56 36 Q50 40 48 46', '#a59bc9', 6)}<circle cx="48" cy="56" r="4" fill="#a59bc9" /></>,
  thoughtGrapes: () => <><g fill="#fff"><ellipse cx="50" cy="42" rx="46" ry="32" /><circle cx="26" cy="82" r="8" /><circle cx="14" cy="94" r="5" /></g><g transform="translate(28 14) scale(.5)">{P.grapes()}</g></>,
  knot: () => line('M18 60 Q30 20 54 44 Q78 72 52 76 Q26 74 44 44 Q62 18 84 48', '#8d62bf', 9),
  bounce: () => line('M10 86 Q22 30 40 84 Q52 40 66 84 Q76 56 90 82', '#fff', 6, { strokeDasharray: '2 12', opacity: 0.95 }),
  ring: () => <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" className="aw-beat"><path d="M34 34 Q22 50 34 66" /><path d="M20 22 Q0 50 20 78" opacity="0.75" /><path d="M66 34 Q78 50 66 66" /><path d="M80 22 Q100 50 80 78" opacity="0.75" /></g>,
  plank: () => <><path d="M0 44 H100 L94 62 H0z" fill="#c98d54" /><path d="M0 44 H100 L98 50 H0z" fill="#e7b57c" />{line('M20 56 H40 M56 55 H80', '#a4683f', 3)}</>,
  wheat: () => <g className="aw-sway">{[30, 50, 70].map((x, i) => <g key={x}>{line(`M${x} 98 Q${x + 2} 60 ${x} ${28 - (i % 2) * 10}`, '#cf9a34', 4)}{[0, 1, 2, 3].map(k => <g key={k} fill="#f3c55a"><ellipse cx={x - 6} cy={44 - (i % 2) * 10 - k * 9 + 6} rx="4" ry="7" transform={`rotate(-30 ${x - 6} ${50 - (i % 2) * 10 - k * 9})`} /><ellipse cx={x + 6} cy={44 - (i % 2) * 10 - k * 9 + 6} rx="4" ry="7" transform={`rotate(30 ${x + 6} ${50 - (i % 2) * 10 - k * 9})`} /></g>)}</g>)}</g>,
  hat: () => <><path d="M4 74 Q12 22 50 20 Q88 22 96 74 Q50 48 4 74z" fill="#36224f" />{line('M6 72 Q50 48 94 72', '#ffc83a', 6)}<circle cx="50" cy="40" r="8" fill="#fff" /></>,
  peekEyes: () => <g className="aw-blink" style={{ transformOrigin: '50px 50px' }}><ellipse cx="28" cy="50" rx="20" ry="24" fill="#fff" /><ellipse cx="72" cy="50" rx="20" ry="24" fill="#fff" /><circle cx="32" cy="52" r="11" fill="#38202b" /><circle cx="68" cy="52" r="11" fill="#38202b" /><circle cx="28" cy="47" r="4" fill="#fff" /><circle cx="64" cy="47" r="4" fill="#fff" /></g>,
  shadow: () => <g opacity="0.5" className="aw-drift"><ellipse cx="50" cy="56" rx="42" ry="36" fill="#3d3560" /><circle cx="38" cy="50" r="5" fill="#cfc9e2" /><circle cx="62" cy="50" r="5" fill="#cfc9e2" /></g>,
  lantern: () => <><circle cx="50" cy="54" r="46" fill="#ffe89a" opacity="0.4" className="aw-beat" />{line('M34 24 Q50 -2 66 24', '#7a4e2c', 5)}<rect x="28" y="24" width="44" height="60" rx="10" fill="#ffe89a" stroke="#7a4e2c" strokeWidth="6" /><path className="aw-flame" d="M50 74 Q36 58 50 38 Q64 58 50 74z" fill="#ff9d2e" /></>,
  zzz: () => <g fontFamily='"Fredoka One"' fill="#fff" stroke="#7a6bc9" strokeWidth="3" paintOrder="stroke" className="aw-bob"><text x="8" y="92" fontSize="34">z</text><text x="34" y="64" fontSize="44">z</text><text x="62" y="34" fontSize="50">Z</text></g>,
  // Comic-book noises: they're read aloud when tapped
  roar: () => burst('ROAR!'), wolfCry: () => burst('WOLF!', '#fff', '#d13b45'), haha: () => burst('HA HA', '#fff0a5', '#c4602a'),
  meow: () => burst('MEOW', '#fff', '#5d5779'), wow: () => burst('!', '#ff8a5c', '#fff'), shh: () => burst('shh', '#dfe4ff', '#5a62a6'),
  hmph: () => burst('hmph', '#ffe0d2', '#b84d1f'), quack: () => burst('quack', '#fff6ae', '#c48410'), tick: () => burst('tick!', '#fff', '#37793a'),
  pop: () => burst('POP!', '#ffd23f', '#d13b45'), count: () => burst('1 2 3', '#fff', '#5a62a6'), stomp: () => burst('', '#ffd84d'),
};

export const PROP_NAMES = Object.keys(P);

function Prop({ name, tint }) {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible" aria-hidden="true">
      {P[name](tint)}
    </svg>
  );
}
export default memo(Prop);
