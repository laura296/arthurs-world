import { useEffect, useRef, useState } from 'react';

/**
 * A button for grown-ups: it only fires after being held, with a filling ring
 * of progress. Keeps settings out of reach of a curious three-year-old.
 *
 * @param {Function} onHold — called once the hold completes
 * @param {number} [ms=1500] — how long to hold
 */
export default function HoldButton({ onHold, ms = 1500, className = '', children, ...rest }) {
  const [holding, setHolding] = useState(false);
  const timer = useRef(null);

  const cancel = () => { clearTimeout(timer.current); setHolding(false); };
  useEffect(() => () => clearTimeout(timer.current), []);

  const start = () => {
    clearTimeout(timer.current);
    setHolding(true);
    timer.current = setTimeout(() => { setHolding(false); onHold(); }, ms);
  };

  return (
    <button
      type="button"
      className={`relative overflow-hidden ${className}`}
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onKeyDown={e => { if (e.key === 'Enter' && !e.repeat) start(); }}
      onKeyUp={cancel}
      onContextMenu={e => e.preventDefault()}
      {...rest}
    >
      <span aria-hidden="true" className="absolute inset-0 origin-left bg-white/40"
            style={{ transform: `scaleX(${holding ? 1 : 0})`, transition: `transform ${holding ? ms : 150}ms linear` }} />
      <span className="relative">{children}</span>
    </button>
  );
}
