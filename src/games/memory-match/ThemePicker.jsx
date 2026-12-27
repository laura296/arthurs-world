import { THEMES, SIDEKICKS, stickerPath } from './cardData';
import Starfield from '../../components/Starfield';
import PictureCard from '../../components/PictureCard';
import { sayLabel } from '../../hooks/useNarration';
import { playBoing } from '../../hooks/useSound';

const themeList = Object.values(THEMES);

export default function ThemePicker({ onSelectTheme }) {
  return (
    <div className="relative w-full h-full bg-night overflow-y-auto no-scrollbar">
      <Starfield />

      <div className="relative z-10 p-5 pt-24 min-h-full flex items-center">

        <div className="grid grid-cols-2 landscape:grid-cols-3 gap-5 w-full max-w-4xl mx-auto">
          {themeList.map((theme, i) => {
            const sidekick = SIDEKICKS[theme.id];
            return (
              <PictureCard
                key={theme.id}
                label={theme.label}
                rim="#3f9fc4"
                delay={i * 0.07}
                className="aspect-[4/3]"
                onClick={() => { playBoing(); sayLabel(theme.label); onSelectTheme(theme.id); }}
              >
                <img src={theme.bgImage} alt="" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
                {sidekick && (
                  <img src={stickerPath(theme.id, sidekick.id)} alt=""
                       className="absolute top-3 right-3 w-20 h-20 object-contain animate-float drop-shadow-lg" />
                )}
              </PictureCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
