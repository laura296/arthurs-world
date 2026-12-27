/**
 * The big picture button used across the hub: art edge to edge in a chunky
 * frame that squashes when pressed. The name is small and for grown-ups; the
 * child hears it instead.
 *
 * @param {string} label
 * @param {string} rim — frame colour
 * @param {number} [delay] — entrance delay in seconds
 */
export default function PictureCard({ label, rim, delay = 0, onClick, className = '', labelClass = 'text-2xl', children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`aw-picture-card animate-spring-in ${className}`}
      style={{ '--rim': rim, animationDelay: `${delay}s`, animationFillMode: 'backwards' }}
    >
      <span className="absolute inset-0 overflow-hidden rounded-[26px]">
        {children}
        <span className="absolute inset-x-0 bottom-0 pt-10 pb-2.5 px-3 text-center font-heading text-white leading-tight"
              style={{ background: 'linear-gradient(to top, rgba(60,24,80,0.72), rgba(60,24,80,0))' }}>
          <span className={`${labelClass} drop-shadow`}>{label}</span>
        </span>
      </span>
    </button>
  );
}
