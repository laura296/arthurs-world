import Actor from './Actor';
import Prop from './Prop';

/** One thing on stage: a character or a prop, as described by casting.js. */
export default function Sprite({ sprite, pose }) {
  return sprite.actor
    ? <Actor who={sprite.actor} mood={sprite.mood} pose={pose || sprite.pose} />
    : <Prop name={sprite.prop} tint={sprite.tint} />;
}
