import { SCENES } from './sceneData';
import Starfield from '../../components/Starfield';
import PictureCard from '../../components/PictureCard';
import { sayLabel } from '../../hooks/useNarration';
import { playBoing } from '../../hooks/useSound';

const sceneList = Object.values(SCENES);

export default function ScenePicker({ onSelectScene }) {
  return (
    <div className="relative w-full h-full bg-night overflow-y-auto no-scrollbar">
      <Starfield />

      <div className="relative z-10 p-5 pt-24 min-h-full flex items-center">

        <div className="grid grid-cols-2 landscape:grid-cols-3 gap-5 w-full max-w-4xl mx-auto">
          {sceneList.map((scene, i) => (
            <PictureCard
              key={scene.id}
              label={scene.label}
              rim="#b06ad8"
              delay={i * 0.07}
              className="aspect-[4/3]"
              onClick={() => { playBoing(); sayLabel(scene.label); onSelectScene(scene.id); }}
            >
              <img src={scene.bgImage} alt="" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
            </PictureCard>
          ))}
        </div>
      </div>
    </div>
  );
}
