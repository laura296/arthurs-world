import HeadquartersGame from './HeadquartersGame';

/** Help Anger calm down by turning the fires to snow. */
const STEPS = [
  { play: 'cool', friend: 'sadness', say: 'Anger is too hot! Tap the fire!', count: 5 },
  { play: 'cool', friend: 'joy', say: 'More fires! Cool them down!', count: 7 },
  { play: 'cool', friend: 'joy', say: 'Nearly calm! Last ones!', count: 8 },
];

export default function AngerCoolDown() {
  return <HeadquartersGame orb="anger" steps={STEPS} />;
}
