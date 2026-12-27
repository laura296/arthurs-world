/**
 * Who's who in the picture-books. Each entry only lists what makes a character
 * themselves; Actor.jsx turns it into a drawing.
 */
const fur = (light, base, shade, belly) => ({ light, base, shade, belly });

export const CRITTERS = {
  lion:        { ...fur('#ffdf9a', '#f5b042', '#c9762a', '#fff0cc'), mane: '#c4602a', ears: 'round', tail: 'tuft', snout: 'muzzle', inner: '#ffd9a0' },
  mouse:       { ...fur('#e9dff0', '#bfb0cf', '#8a79a6', '#fbf3ff'), ears: 'big', tail: 'long', snout: 'button', whiskers: true },
  countryMouse: { ...fur('#f1d9b5', '#cda06c', '#94683f', '#fff2dc'), ears: 'big', tail: 'long', snout: 'button', whiskers: true, scarf: '#6fae55' },
  townMouse:   { ...fur('#e9e6f5', '#b8b3d6', '#8079ab', '#fbf8ff'), ears: 'big', tail: 'long', snout: 'button', whiskers: true, scarf: '#d94f70', hat: 'top' },
  fox:         { ...fur('#ffb871', '#f0813a', '#b84d1f', '#fff3e2'), ears: 'pointy', tail: 'bushy', snout: 'muzzle', inner: '#5a2c22', whiskers: true },
  wolf:        { ...fur('#c6cde0', '#8d97b5', '#5a6286', '#eef1fa'), ears: 'pointy', tail: 'bushy', snout: 'muzzle', iris: '#e0a92e' },
  tortoise:    { ...fur('#c9e89a', '#93c65c', '#5c9340', '#fbf0c0'), shell: '#b57a3e', snout: 'none', wide: true },
  hare:        { ...fur('#f3dfc4', '#d4ab7c', '#a0744a', '#fff6e8'), ears: 'long', tail: 'puff', snout: 'button', tooth: true },
  ant:         { ...fur('#e58a66', '#b8492f', '#7a2a24', '#f2b08e'), ears: 'antennae', snout: 'none', scarf: '#ffcf4a', eye: 13 },
  grasshopper: { ...fur('#d5f28f', '#8ccb3f', '#4f8f2c', '#f1fbc9'), ears: 'antennae', snout: 'none', eye: 14, gap: 25, hat: 'top' },
  bunny:       { ...fur('#ffffff', '#f7e6ec', '#d9b5c5', '#ffffff'), ears: 'long', tail: 'puff', snout: 'button', tooth: true },
  rabbit:      { ...fur('#fff0b8', '#eccf74', '#b9964a', '#fffbe2'), ears: 'long', tail: 'puff', snout: 'button', tooth: true },
  kitten:      { ...fur('#ffd9ad', '#f6ad6b', '#c97a41', '#fff4e6'), ears: 'pointy', tail: 'long', snout: 'button', whiskers: true, stripe: '#d9803f', iris: '#4e9f5b' },
  cat:         { ...fur('#8f8aa8', '#5d5779', '#38324f', '#cfc9e2'), ears: 'pointy', tail: 'long', snout: 'button', whiskers: true, iris: '#d9c22e' },
  puppy:       { ...fur('#fff4e0', '#f1d6a8', '#bf9362', '#fffaf0'), ears: 'floppy', tail: 'long', snout: 'muzzle', patch: '#b9814c' },
  hedgehog:    { ...fur('#fbe3c4', '#e6bd8c', '#b98a5c', '#fff3e0'), ears: 'round', snout: 'muzzle', spikes: '#7b5638' },
  duck:        { ...fur('#fff6ae', '#ffd93b', '#dba51a', '#fffbd8'), snout: 'bill', feet: '#ff9d2e', fluff: '#ffe66b' },
  owl:         { ...fur('#dcb58d', '#a9764c', '#6f492f', '#f6e2c4'), ears: 'tufts', snout: 'beak', discs: '#f8e8cf', feet: '#ffb020', eye: 14, gap: 22, fat: true },
  bear:        { ...fur('#dba56a', '#b0743c', '#7c4a26', '#f0cf9f'), ears: 'round', snout: 'muzzle', inner: '#f0cf9f' },
  mummyBear:   { ...fur('#c98f5c', '#96602f', '#653b1c', '#e6bf8d'), ears: 'round', snout: 'muzzle', inner: '#e6bf8d', scarf: '#f28bb0', fat: true },
  teddy:       { ...fur('#ffe0bf', '#f1b98b', '#c4835a', '#fff1df'), ears: 'round', snout: 'muzzle', inner: '#fff1df', scarf: '#5aa9e6' },
  honeyBear:   { ...fur('#ffe08a', '#f7b733', '#cc8420', '#ffeeb0'), ears: 'round', snout: 'muzzle', inner: '#e59b28', fat: true },
  piglet:      { ...fur('#ffe0e6', '#ffb3c4', '#e07f9b', '#fff0f3'), ears: 'pointy', snout: 'pig', nose: '#f58aa6', inner: '#f58aa6', scarf: '#c94f7c' },
  tiger:       { ...fur('#ffc67d', '#fb923c', '#c65f1c', '#fff2d9'), ears: 'round', tail: 'stripy', snout: 'muzzle', stripe: '#4a2a28', nose: '#ff8fa3', whiskers: true },
  roo:         { ...fur('#f1cfa0', '#cf9860', '#97663a', '#fff0d8'), ears: 'long', tail: 'long', snout: 'button' },
  deer:        { ...fur('#f0c795', '#cb8d54', '#8f5b33', '#fff1d9'), ears: 'pointy', snout: 'muzzle', spots: '#fff1d9' },
  horse:       { ...fur('#ffffff', '#eee6f5', '#bcaed3', '#ffffff'), ears: 'pointy', tail: 'bushy', snout: 'muzzle', fluff: '#c9a24a', nose: '#c99bb0' },
  sheep:       { ...fur('#fff9ee', '#f4e8d6', '#cbb8a5', '#fffdf6'), ears: 'floppy', snout: 'button', fluff: '#ffffff', mask: '#f3cfae', nose: '#8a5a48', fat: true },
  croc:        { ...fur('#aee07c', '#62b04c', '#37793a', '#f2f3b0'), snout: 'muzzle', tooth: true, nose: '#37793a', wide: true, tail: 'long', eye: 13, fat: true },
  monster:     { ...fur('#e6c7ff', '#b98af0', '#7d55c7', '#f3e4ff'), ears: 'horns', tooth: true, spots: '#8fe3ff', eye: 14, gap: 24, wide: true, fat: true },
  monsterYellow: { ...fur('#fff6b0', '#ffd43b', '#e09c14', '#fffbdc'), ears: 'horns', tooth: true, eye: 14, gap: 24, wide: true, fat: true },
  monsterBlue: { ...fur('#c9e6ff', '#6db5f5', '#3a78c9', '#e8f5ff'), ears: 'horns', tooth: true, eye: 14, gap: 24, wide: true, fat: true },
  monsterRed:  { ...fur('#ffb8a0', '#f5614a', '#b5302f', '#ffe0d2'), ears: 'horns', tooth: true, eye: 14, gap: 24, wide: true, fat: true },
  monsterGrey: { ...fur('#dcd6ee', '#a59bc9', '#6b608f', '#f1edfa'), ears: 'horns', tooth: true, eye: 14, gap: 24, wide: true, fat: true },
  monsterGreen: { ...fur('#d3f5c0', '#86d078', '#4a9a56', '#effce6'), ears: 'horns', tooth: true, eye: 14, gap: 24, wide: true, fat: true },
  monsterPink: { ...fur('#ffd6e8', '#ff93bf', '#d65a92', '#fff0f7'), ears: 'horns', tooth: true, eye: 14, gap: 24, wide: true, fat: true },
  monsterRainbow: { ...fur('#fff0a8', '#ff9fc4', '#7f8df5', '#fff7e0'), ears: 'horns', tooth: true, spots: '#8fe3ff', eye: 14, gap: 24, wide: true, fat: true },
};

const cloth = (outfitLight, outfit, outfitShade) => ({ outfitLight, outfit, outfitShade });
const hair = (kind, hairLight, hairColor, hairShade) => ({ hair: kind, hairLight, hairColor, hairShade });
const PALE = '#ffd9bd';
const TAN = '#eeb588';
const BROWN = '#b87748';
const dwarf = (tint, beard) => ({ skin: TAN, ...cloth('#fff', tint, tint), ...hair('none', '#fff', beard, beard), beard, hat: 'dwarf', hatTint: tint, belt: '#5b3b26' });

export const PEOPLE = {
  shepherd:   { skin: TAN, ...cloth('#b9e08a', '#74b04a', '#48782f'), ...hair('spiky', '#b87a48', '#84502c', '#58331d'), belt: '#8a5a34', legs: '#a77b50' },
  farmer:     { skin: PALE, ...cloth('#86b8f0', '#4a7fc4', '#2c528f'), ...hair('short', '#d59a5c', '#a2683a', '#6f4425'), hat: 'straw', beard: '#c98d54', legs: '#4a7fc4' },
  villager1:  { skin: BROWN, skinShade: '#8a5230', ...cloth('#ffb38a', '#e8743b', '#a94a22'), ...hair('curly', '#4a3032', '#2f1e22', '#241519'), gown: true, apron: true, iris: '#5b3820' },
  villager2:  { skin: PALE, ...cloth('#c5a5e8', '#8d62bf', '#5e3b8c'), ...hair('short', '#d5b06a', '#ae8440', '#7c5a26'), belt: '#5b3b26', moustache: '#ae8440' },
  villager3:  { skin: TAN, ...cloth('#9be0cf', '#46ad95', '#2a7565'), ...hair('bun', '#dcd9e6', '#aaa5bd', '#7f7996'), gown: true, apron: true },
  cinderella: { skin: PALE, ...cloth('#d9c3a5', '#a98a6b', '#75593f'), ...hair('long', '#ffeaa0', '#f5c84c', '#cf9628'), gown: true, apron: true, bow: '#6aa9e8' },
  cinderellaBall: { skin: PALE, ...cloth('#f0faff', '#8ecbff', '#4d86dd'), ...hair('bun', '#ffeaa0', '#f5c84c', '#cf9628'), gown: true, trim: '#fff', hat: 'tiara' },
  stepsister1: { skin: PALE, ...cloth('#ffc2dc', '#ef6da4', '#ae3a72'), ...hair('curly', '#e8794a', '#c4512b', '#963a1e'), gown: true, trim: '#ffe08a', bow: '#ffe08a', iris: '#4e9f5b' },
  stepsister2: { skin: PALE, ...cloth('#d8f0a0', '#96c93d', '#5e8c22'), ...hair('bun', '#7d5a4a', '#4f342b', '#38231d'), gown: true, trim: '#c78aff', bow: '#c78aff' },
  fairy:      { skin: PALE, ...cloth('#f0dcff', '#b58af2', '#7650c0'), ...hair('bun', '#ffffff', '#e6e0f5', '#b9afd6'), gown: true, wings: true, trim: '#ffe08a' },
  prince:     { skin: TAN, ...cloth('#fff', '#e9edfa', '#a4aed4'), ...hair('short', '#8a5a3c', '#5c3825', '#3d2417'), hat: 'crown', cape: '#c43b4e', trim: '#ffc83a', legs: '#3f5fa8', belt: '#ffc83a' },
  snowWhite:  { skin: '#ffe6d6', ...cloth('#fff3a8', '#ffd23f', '#d89a1c'), ...hair('bob', '#4a4468', '#2a2440', '#1c182e'), gown: true, trim: '#e8485a', bow: '#e8485a', cape: '#3f6fd0', iris: '#6b4a2e' },
  queen:      { skin: '#ffe0d0', ...cloth('#b07ae0', '#6d3aa8', '#40206b'), ...hair('long', '#4f3f66', '#30253f', '#211930'), gown: true, hat: 'crown', cape: '#a8284a', trim: '#ffc83a', iris: '#4e9f5b' },
  oldWoman:   { skin: '#f2cdb0', ...cloth('#8a7aa8', '#5b4c7a', '#3a2f52'), ...hair('bun', '#fff', '#d8d5e5', '#a9a4be'), gown: true, hat: 'hood' },
  dwarf1: dwarf('#ef5350', '#fff'), dwarf2: dwarf('#42a5f5', '#f0e2c8'), dwarf3: dwarf('#66bb6a', '#d98c4a'),
  dwarf4: dwarf('#ffb300', '#fff'), dwarf5: dwarf('#ab47bc', '#c9b8a5'), dwarf6: dwarf('#ff7043', '#8a5a3c'), dwarf7: dwarf('#26a69a', '#f0e2c8'),
  hook:       { skin: PALE, ...cloth('#ff8a7a', '#d13b45', '#8a1f38'), ...hair('curly', '#4f3f66', '#30253f', '#211930'), hat: 'pirate', moustache: '#30253f', trim: '#ffc83a', belt: '#ffc83a', legs: '#30253f', hook: true },
  smee:       { skin: PALE, ...cloth('#fff', '#8fc6ee', '#4f8fc4'), ...hair('bald', '#fff', '#f0ecf5', '#c9c2da'), belt: '#e0527a', beard: '#f0ecf5', legs: '#4f6fa8' },
  peter:      { skin: TAN, ...cloth('#c5ec86', '#6cb33f', '#3d7d2c'), ...hair('spiky', '#ef9f55', '#c9702c', '#8f4a1c'), hat: 'feather', belt: '#7a4e2c', legs: '#8cc152' },
  pixie:      { skin: PALE, ...cloth('#eaffa5', '#b5e04a', '#76a825'), ...hair('bun', '#ffeaa0', '#f5c84c', '#cf9628'), gown: true, wings: true },
  lostBoy:    { skin: BROWN, skinShade: '#8a5230', ...cloth('#e2bd8f', '#b98a5c', '#7f5a38'), ...hair('curly', '#4a3032', '#2f1e22', '#241519'), belt: '#5b3b26', iris: '#5b3820' },
};
