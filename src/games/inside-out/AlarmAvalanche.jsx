import HeadquartersGame from './HeadquartersGame';

/** Pop Anxiety's worries as they float up. */
const STEPS = [
  { play: 'pop', friend: 'anxiety', say: 'So many worries! Pop them!', count: 6 },
  { play: 'pop', friend: 'anxiety', say: 'That feels better! Pop some more!', count: 8 },
];

export default function AlarmAvalanche() {
  return <HeadquartersGame orb="anxiety" steps={STEPS} />;
}
