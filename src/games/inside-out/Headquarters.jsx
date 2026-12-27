/** Headquarters: a sunny round window over glowing shelves of memories. `tint` colours the floor light. */
const SHELF = ['#facc15', '#60a5fa', '#f87171', '#4ade80', '#a78bfa', '#facc15', '#5eead4', '#f9a8d4', '#facc15', '#60a5fa'];

export default function Headquarters({ tint = '#facc15' }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(180deg, #ffe3f3 0%, #e6d4ff 52%, #c9b4f5 100%)' }}>
      <div className="absolute left-1/2 top-[-18%] -translate-x-1/2 w-[92vmin] h-[92vmin] rounded-full border-[1.4rem] border-white/70 overflow-hidden"
           style={{ background: 'linear-gradient(180deg, #8fd3ff 0%, #d8f1ff 60%, #ffeec2 100%)' }}>
        <div className="absolute left-[14%] top-[52%] w-40 h-12 rounded-full bg-white/80" />
        <div className="absolute right-[12%] top-[34%] w-48 h-14 rounded-full bg-white/70" />
      </div>
      {['left-0', 'right-0'].map(side => (
        <div key={side} className={`absolute ${side} top-[24%] w-16 flex flex-col gap-4 items-center opacity-80`}>
          {SHELF.map((c, i) => (
            <div key={i} className="w-9 h-9 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #fff 0%, ${c} 55%)`, boxShadow: `0 0 1rem ${c}` }} />
          ))}
        </div>
      ))}
      <div className="absolute left-1/2 bottom-[-32vmin] -translate-x-1/2 w-[170vmax] h-[62vmin] rounded-[50%]"
           style={{ background: `radial-gradient(ellipse at 50% 0%, #fff7df 0%, ${tint}88 45%, #a583e8 100%)`, boxShadow: '0 -0.6rem 0 rgba(255,255,255,0.55)' }} />
    </div>
  );
}
