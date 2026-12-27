import HeadquartersGame from './HeadquartersGame';

/** Joy's console: find the matching friends. */
const STEPS = [
  { play: 'hunt', friend: 'joy', say: 'Can you find me?', target: 'joy', count: 2, total: 6 },
  { play: 'hunt', friend: 'sadness', say: 'Now find Sadness!', target: 'sadness', count: 3, total: 6 },
  { play: 'hunt', friend: 'disgust', say: 'Find all the green ones!', target: 'disgust', count: 3, total: 9 },
  { play: 'hunt', friend: 'fear', say: 'Where is Fear?', target: 'fear', count: 4, total: 9 },
];

export default function ControlPanelMeltdown() {
  return <HeadquartersGame orb="joy" steps={STEPS} />;
}
