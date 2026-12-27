import { useEffect } from 'react';
import { sayLabel } from '../hooks/useNarration';

/** A speech bubble that is also spoken, because Arthur can't read it yet. */
export default function SayBubble({ text, delay = 0, className = '' }) {
  useEffect(() => {
    const t = setTimeout(() => sayLabel(text.replace(/[^\p{L}\p{N}\s'’!?.,&-]/gu, '').trim()), delay);
    return () => clearTimeout(t);
  }, [text, delay]);

  return (
    <div key={text} className={`relative bg-white rounded-3xl px-5 py-3 shadow-aw-lg border-4 border-amber-100 animate-bounce-in
                     text-2xl font-heading text-amber-900 leading-tight max-w-[13rem] text-center ${className}`}>
      {text}
      <span className="absolute left-[-0.6rem] top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-white border-l-4 border-b-4 border-amber-100" />
    </div>
  );
}
