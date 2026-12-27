import HeadquartersGame from './HeadquartersGame';

/** Everyone needs a hand: one step from each of the other games. */
const STEPS = [
  { play: 'hunt', friend: 'joy', say: 'Find all the Joys!', target: 'joy', count: 3, total: 6 },
  { play: 'cool', friend: 'sadness', say: 'Help Anger cool down!', count: 6 },
  { play: 'pop', friend: 'anxiety', say: 'Pop all the worries!', count: 7 },
];

export default function ChainReactionCrisis() {
  return <HeadquartersGame orb="fear" steps={STEPS} />;
}
