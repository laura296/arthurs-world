import { memo } from 'react';
import { COVERS } from '../../data/covers';
import { parseSprite } from './casting';
import Sprite from './Sprite';
import Stage from './Stage';

/** Picture for a game or book card. Painted cover if there is one, otherwise a staged scene. */
function Cover({ game }) {
  const scene = COVERS[game.id];
  if (!scene) {
    return game.cover
      ? <img src={game.cover} alt="" loading="lazy" decoding="async" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
      : <span className="absolute inset-0 flex items-center justify-center text-7xl">{game.emoji}</span>;
  }
  const [place, ...sprites] = scene;
  return (
    <span className="absolute inset-0 aw-still">
      <Stage place={place} />
      {sprites.map(([spec, x, y, w], i) => (
        <span key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, transform: 'translate(-50%, -50%)' }}>
          <Sprite sprite={parseSprite(spec)} />
        </span>
      ))}
    </span>
  );
}
export default memo(Cover);
