import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { playRichTap } from '../hooks/useSound';
import { parentPath } from '../lib/navigation';

/**
 * The one always-visible way out of any screen.
 *
 * Goes *up* a level (game → section → home) rather than back through browser
 * history, so it still works after a refresh or when opened from the home
 * screen. Rendered in a portal so an animated ancestor can never drag it out of
 * its corner. Solid cream + amber keeps it visible on every background.
 *
 * @param {Function} [onBack] — override, e.g. to step from a level to the level map
 */
export default function BackButton({ onBack }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return createPortal(
    <button
      onClick={() => {
        playRichTap();
        if (onBack) onBack();
        else navigate(parentPath(pathname));
      }}
      className="aw-back-button"
      aria-label="Go back"
    >
      <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor"
           strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="15 18.5 8.5 12 15 5.5" />
      </svg>
    </button>,
    document.body,
  );
}
