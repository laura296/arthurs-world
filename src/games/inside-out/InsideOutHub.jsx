import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BackButton from '../../components/BackButton';
import PictureCard from '../../components/PictureCard';
import { playNavigate } from '../../hooks/useSound';
import { sayLabel } from '../../hooks/useNarration';
import { MemoryOrb } from './Characters';
import { FRIENDS, loadOrbs } from './insideOutData';
import Headquarters from './Headquarters';

const DOORS = [
  { path: 'control-panel-meltdown', label: 'Help Joy', friends: ['joy'], bg: 'linear-gradient(160deg, #fff3b8, #fdb93a)', rim: '#e59a1c' },
  { path: 'anger-cool-down', label: 'Help Anger', friends: ['anger'], bg: 'linear-gradient(160deg, #ffd9c4, #ff8a6b)', rim: '#d9573c' },
  { path: 'alarm-avalanche', label: 'Help Anxiety', friends: ['anxiety'], bg: 'linear-gradient(160deg, #d2fbf0, #56cdb9)', rim: '#259684' },
  { path: 'chain-reaction-crisis', label: 'Help everyone', friends: ['sadness', 'joy', 'fear'], bg: 'linear-gradient(160deg, #ece0ff, #a98bf0)', rim: '#7b58cf' },
];

/** Headquarters: four big doors, and a shelf of the memory orbs Arthur has won. */
export default function InsideOutHub() {
  const { mode, section } = useParams();
  const navigate = useNavigate();
  const [orbs] = useState(() => loadOrbs().slice(-8));

  return (
    <div className="relative w-full h-full overflow-hidden">
      <Headquarters />
      <BackButton />
      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-6 px-6 pt-24 landscape:pt-4 pb-4">
        <div className="grid grid-cols-2 gap-6 w-full max-w-[42rem] landscape:max-w-[38rem]">
          {DOORS.map((d, i) => (
            <PictureCard key={d.path} label={d.label} rim={d.rim} delay={i * 0.08} className="aspect-square landscape:aspect-[3/2]"
              onClick={() => { playNavigate(); sayLabel(d.label); navigate(`/games/${mode}/${section}/${d.path}`); }}>
              <div className="absolute inset-0 flex items-end justify-center pb-3" style={{ background: d.bg }}>
                {d.friends.map(id => {
                  const { Char } = FRIENDS[id];
                  return <div key={id} className={d.friends.length > 1 ? '-mx-3' : ''}><Char size={d.friends.length > 1 ? 96 : 130} /></div>;
                })}
              </div>
            </PictureCard>
          ))}
        </div>
        <div className="flex gap-2 h-14 shrink-0">
          {orbs.map((c, i) => <MemoryOrb key={i} color={c} size={52} />)}
        </div>
      </div>
    </div>
  );
}
