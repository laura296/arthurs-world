import React, { useState, useCallback, useEffect, useRef, cloneElement } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BackButton from './BackButton';
import Stage from './theatre/Stage';
import Sprite from './theatre/Sprite';
import { THEATRE, castElement } from './theatre/casting';
import {
  playTap, playSuccess, playBoing, playPop,
  playSparkle, playWhoosh, playPoof, playSnap,
  playFlap, playPageTurn, playCollectPing, playSplash,
} from '../hooks/useSound';
import { useCelebration } from './CelebrationOverlay';
import { useParticleBurst } from './ParticleBurst';
import { speakText as speakNarration, stopSpeaking } from '../hooks/useNarration';
import { playAnimalSound } from '../hooks/useAnimalSounds';

/**
 * Interactive StoryBook engine.
 *
 * Props:
 *   story: {
 *     title: string,
 *     audioDir: string (optional, e.g. '/arthurs-world/audio/three-pigs'),
 *     theatre: string (optional, key in theatre/casting.js: draws the cast and
 *              backdrops for pages that have no `image`),
 *     pages: [{
 *       bg: string (tailwind gradient fallback),
 *       scene: React node (SVG background),
 *       image: string (AI-generated illustration URL),
 *       text: string (narration text),
 *       elements: [{ id, x, y, content, size, bg, rounded, w, h, pad, z }],
 *       interactions: [{
 *         id: string,
 *         type: 'tap-reveal' | 'tap-color' | 'tap-grow' | 'tap-sound' | 'tap-count' |
 *               'tap-wiggle' | 'tap-shake' | 'tap-sparkle' | 'tap-spin' |
 *               'drag-to-target' | 'tap-animate' | 'tap-swap' | 'tap-hide',
 *         targetId: string,
 *         data: any,
 *       }],
 *     }]
 *   }
 */

// ─── Audio playback ──────────────────────────────────────────────

let currentAudio = null;

function stopNarration() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  stopSpeaking();
}

/** @param {Function} [onEnd] called when the reading finishes by itself */
function speak(text, audioSrc, onEnd) {
  stopNarration();
  if (!audioSrc) {
    speakNarration(text, onEnd);
    return;
  }
  const audio = new Audio(audioSrc);
  currentAudio = audio;
  audio.onended = () => { if (currentAudio === audio) currentAudio = null; onEnd?.(); };
  audio.play().catch(() => {
    if (currentAudio !== audio) return; // already moved on to another page
    currentAudio = null;
    speakNarration(text, onEnd);
  });
}

// Sizes in the stories were drawn for a phone-sized page; grow them with the screen.
const unit = (px) => `calc(min(100vw, 75vh) / 480 * ${px})`;

// ─── Sparkle particles ──────────────────────────────────────────

function SparkleParticles({ active }) {
  if (!active) return null;
  const particles = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    const dist = 30 + Math.random() * 20;
    return {
      key: i,
      tx: Math.cos(angle) * dist,
      ty: Math.sin(angle) * dist,
      color: ['#facc15', '#ec4899', '#38bdf8', '#22c55e', '#a78bfa', '#fb923c', '#ef4444', '#fbbf24'][i],
      size: 6 + Math.random() * 6,
    };
  });

  return (
    <div className="absolute inset-0 pointer-events-none z-50">
      {particles.map(p => (
        <div
          key={p.key}
          className="absolute left-1/2 top-1/2 rounded-full animate-sparkle-particle"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            '--tx': `${p.tx}px`,
            '--ty': `${p.ty}px`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Flap reveal — paper lift animation ─────────────────────────
function FlapReveal({ flapContent, revealContent, isOpen, onToggle }) {
  return (
    <div className="relative cursor-pointer" onClick={onToggle} style={{ perspective: '600px' }}>
      {/* Hidden content underneath */}
      <div className={`transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
        {revealContent}
      </div>
      {/* Flap on top */}
      <div
        className={`absolute inset-0 ${isOpen ? 'animate-flap-open' : 'animate-flap-close'}`}
        style={{
          transformOrigin: 'top center',
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden',
          filter: isOpen ? undefined : 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))',
        }}
      >
        {flapContent}
      </div>
    </div>
  );
}

// ─── Speech bubble — bouncy pop-in ──────────────────────────────
function SpeechBubble({ text, visible }) {
  if (!visible) return null;
  return (
    <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-speech-pop">
      <div className="bg-white rounded-2xl px-4 py-2 shadow-lg border-2 border-amber-200/60
                      relative max-w-[180px] text-center">
        <p className="text-base font-body text-gray-800 leading-snug">{text}</p>
        {/* Triangle pointer */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4
                        bg-white border-r-2 border-b-2 border-amber-200/60
                        rotate-45 -mb-1" />
      </div>
    </div>
  );
}

// ─── Drop zone indicator ─────────────────────────────────────────

function DropZone({ zone, active }) {
  if (!active) return null;
  return (
    <div
      className="absolute border-3 border-dashed border-white/50 rounded-full animate-pulse pointer-events-none z-5"
      style={{
        left: `${zone.x}%`,
        top: `${zone.y}%`,
        width: zone.radius * 2,
        height: zone.radius * 2,
        transform: 'translate(-50%, -50%)',
      }}
    />
  );
}

// ─── Interactive element ─────────────────────────────────────────

function InteractiveElement({ el, interactions, pageState, setPageState, containerRef, theatre }) {
  const myInteractions = interactions.filter(i => i.targetId === el.id);
  const state = pageState[el.id] || {};
  const dragRef = useRef(null);
  const [dragOffset, setDragOffset] = useState(null);
  const [pressed, setPressed] = useState(false);

  // Check if this element has a drag interaction
  const dragInteraction = myInteractions.find(i => i.type === 'drag-to-target');
  const isDraggable = dragInteraction && !state.dropped;

  const handleTap = useCallback(() => {
    // Skip tap handling if element is being dragged
    if (isDraggable) return;

    myInteractions.forEach(inter => {
      switch (inter.type) {
        case 'tap-reveal': {
          playPop();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], revealed: true, revealContent: inter.data.content },
          }));
          break;
        }
        case 'tap-color': {
          playTap();
          const colors = inter.data.colors;
          const currentIdx = (state.colorIdx || 0);
          const nextIdx = (currentIdx + 1) % colors.length;
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], colorIdx: nextIdx, color: colors[nextIdx] },
          }));
          break;
        }
        case 'tap-grow': {
          playBoing();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], grown: !(prev[el.id]?.grown) },
          }));
          break;
        }
        case 'tap-sound': {
          // Prefer synthesised SFX, fall back to TTS
          if (inter.data.sfx && playAnimalSound(inter.data.sfx)) {
            playBoing();
          } else {
            playBoing();
            speak(inter.data.say);
          }
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], animating: true },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], animating: false },
            }));
          }, 600);
          break;
        }
        case 'tap-count': {
          // Play animal SFX if provided, otherwise default pop
          if (inter.data.sfx) {
            playAnimalSound(inter.data.sfx);
          } else {
            playPop();
          }
          const max = inter.data.max || 5;
          const count = (state.count || 0) + 1;
          if (count >= max) playSuccess();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], count: Math.min(count, max) },
          }));
          break;
        }
        case 'tap-wiggle': {
          playBoing();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], wiggling: true },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], wiggling: false },
            }));
          }, 500);
          break;
        }
        case 'tap-shake': {
          playBoing();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], shaking: true },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], shaking: false },
            }));
          }, 800);
          break;
        }
        case 'tap-sparkle': {
          playSparkle();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], sparkleKey: (prev[el.id]?.sparkleKey || 0) + 1 },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], sparkleKey: 0 },
            }));
          }, 700);
          break;
        }
        case 'tap-spin': {
          playWhoosh();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], spinning: true },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], spinning: false },
            }));
          }, 700);
          break;
        }
        case 'tap-swap': {
          playPop();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], swapped: !(prev[el.id]?.swapped) },
          }));
          break;
        }
        case 'tap-hide': {
          playPoof();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], hiding: true },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], hidden: true },
            }));
          }, 400);
          break;
        }
        case 'tap-jump': {
          playBoing();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], jumping: true },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], jumping: false },
            }));
          }, 850);
          break;
        }
        case 'tap-animate': {
          playBoing();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], customAnim: inter.data.animation, customAnimating: true },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], customAnimating: false },
            }));
          }, inter.data.duration || 1000);
          break;
        }
        case 'flap-reveal': {
          playFlap();
          if (navigator.vibrate) navigator.vibrate(10);
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], flapOpen: !(prev[el.id]?.flapOpen) },
          }));
          break;
        }
        case 'character-speak': {
          playBoing();
          speak(inter.data.say);
          setPageState(prev => ({
            ...prev,
            [el.id]: {
              ...prev[el.id],
              speaking: true,
              speechText: inter.data.say,
              animating: true,
            },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], animating: false },
            }));
          }, 600);
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], speaking: false },
            }));
          }, 3000);
          break;
        }
        case 'scene-transform': {
          playSplash();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], transformed: true },
            _sceneTransform: {
              ...(prev._sceneTransform || {}),
              [inter.data.transformId || el.id]: inter.data.value || true,
            },
          }));
          break;
        }
        case 'peek-a-boo': {
          playPop();
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], peeked: true },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], peekDone: true },
            }));
          }, 400);
          break;
        }
        case 'collect': {
          playCollectPing();
          const target = inter.data.target;
          const collectKey = `_collect_${target}`;
          const count = (pageState[collectKey]?.count || 0) + 1;
          const max = inter.data.max || 3;
          if (count >= max) {
            setTimeout(() => playSuccess(), 200);
          }
          setPageState(prev => ({
            ...prev,
            [el.id]: { ...prev[el.id], collected: true, collecting: true },
            [collectKey]: { count: Math.min(count, max) },
          }));
          setTimeout(() => {
            setPageState(prev => ({
              ...prev,
              [el.id]: { ...prev[el.id], collecting: false, hidden: true },
            }));
          }, 600);
          break;
        }
        default:
          break;
      }
    });

    if (myInteractions.length === 0) {
      playTap();
    }
  }, [myInteractions, state, el.id, setPageState, isDraggable, pageState]);

  // ── Drag handlers ──
  const onPointerDown = useCallback((e) => {
    if (!isDraggable) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      elX: el.x,
      elY: el.y,
      containerW: rect.width,
      containerH: rect.height,
    };
    setDragOffset({ dx: 0, dy: 0 });
  }, [isDraggable, el.x, el.y, containerRef]);

  const onPointerMove = useCallback((e) => {
    if (!dragRef.current) return;
    e.preventDefault();
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setDragOffset({ dx, dy });
  }, []);

  const onPointerUp = useCallback((e) => {
    if (!dragRef.current || !dragInteraction) return;
    e.preventDefault();
    const { containerW, containerH } = dragRef.current;
    const { dx, dy } = dragOffset || { dx: 0, dy: 0 };

    // Current position in percentage
    const currentPctX = el.x + (dx / containerW) * 100;
    const currentPctY = el.y + (dy / containerH) * 100;

    // Check if within drop zone
    const zone = dragInteraction.data.dropZone;
    const distX = (currentPctX - zone.x) * containerW / 100;
    const distY = (currentPctY - zone.y) * containerH / 100;
    const dist = Math.sqrt(distX * distX + distY * distY);

    if (dist < zone.radius) {
      // Success!
      playSnap();
      playSuccess();
      setPageState(prev => ({
        ...prev,
        [el.id]: {
          ...prev[el.id],
          dropped: true,
          dropX: zone.x,
          dropY: zone.y,
        },
      }));
    } else {
      // Snap back
      playTap();
    }

    dragRef.current = null;
    setDragOffset(null);
  }, [dragInteraction, dragOffset, el.x, el.y, el.id, setPageState]);

  // Attach move/up listeners to window when dragging
  useEffect(() => {
    if (!dragOffset) return;
    const move = (e) => onPointerMove(e);
    const up = (e) => onPointerUp(e);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [dragOffset, onPointerMove, onPointerUp]);

  // Hidden elements don't render
  if (state.hidden) return null;

  const isInteractive = myInteractions.length > 0;
  const isHotspot = el.hotspot;
  const scale = state.grown ? 1.4 : 1;

  // Build animation class string
  let animClass = '';
  if (state.jumping) animClass = 'animate-hop-bounce';
  else if (state.wiggling) animClass = 'animate-wiggle';
  else if (state.shaking) animClass = 'animate-shake';
  else if (state.spinning) animClass = 'animate-spin360';
  else if (state.hiding) animClass = 'animate-poof';
  else if (state.animating) animClass = 'animate-bounce';
  else if (state.peeked && !state.peekDone) animClass = 'animate-peek-reveal';
  else if (state.collecting) animClass = 'animate-collect-fly';
  else if (state.customAnimating && state.customAnim) animClass = state.customAnim;

  const bg = state.color || el.bg || '';
  const sprites = theatre ? castElement(theatre, el.id) : [];
  const busy = !!animClass;
  const isHiding = sprites.length > 0 && myInteractions.some(i => i.type === 'tap-reveal' || i.type === 'peek-a-boo')
    && !state.revealed && !state.peeked;

  // Swap content
  const swapInter = myInteractions.find(i => i.type === 'tap-swap');
  let displayContent = el.content;
  if (state.revealed && state.revealContent) {
    displayContent = state.revealContent;
  } else if (swapInter && state.swapped) {
    displayContent = swapInter.data.altContent;
  }

  // Position — use drop position if dropped, or drag offset if dragging
  const posX = state.dropped ? state.dropX : el.x;
  const posY = state.dropped ? state.dropY : el.y;
  const dragTranslate = dragOffset && !state.dropped
    ? `translate(${dragOffset.dx}px, ${dragOffset.dy}px)` : '';
  const bubble = (state.revealed && state.revealContent) || (sprites.length > 0 && state.swapped && displayContent);

  // A hotspot that is only a detail of another drawing (Hook's hat) has nothing of its own to show
  if (theatre && isHotspot && !sprites.length) return null;

  // Characters stand a little larger than the tap area they replace
  const width = sprites.length ? el.w * (sprites[0].actor ? 1.45 : 1.2) * (sprites.length > 1 ? 1.5 : 1) : el.w;

  return (
    <button
      onClick={handleTap}
      data-draggable={isDraggable || undefined}
      onPointerDown={(e) => {
        if (isDraggable) {
          onPointerDown(e);
        } else {
          setPressed(true);
          if (navigator.vibrate) navigator.vibrate(8);
        }
      }}
      onPointerUp={() => { if (!isDraggable) setPressed(false); }}
      onPointerLeave={() => { if (!isDraggable) setPressed(false); }}
      aria-label={el.label || el.id.replace(/-/g, ' ')}
      className={`absolute transition-transform duration-300
                 ${isInteractive ? 'cursor-pointer' : ''}
                 ${isDraggable ? 'cursor-grab active:cursor-grabbing touch-none' : ''}`}
      style={{
        left: `${posX}%`,
        top: `${posY}%`,
        transform: `translate(-50%, -50%) ${dragTranslate} scale(${scale * (pressed && !isDraggable ? 0.93 : 1)})`,
        width: width || isHotspot ? unit(width || 60) : 'auto',
        height: sprites.length ? undefined : (el.h || isHotspot ? unit(el.h || 60) : 'auto'),
        zIndex: dragOffset ? 100 : (el.z || 10),
      }}
    >
      {/* Everything that moves is inside, so an animation can't knock the element out of place */}
      <span
        className={`flex items-end justify-center w-full h-full origin-bottom ${animClass}
                    ${isHotspot ? '' : el.rounded ? 'rounded-full' : 'rounded-2xl'}`}
        style={isHotspot ? undefined : {
          alignItems: 'center',
          fontSize: unit(el.size || 48),
          lineHeight: 1.1,
          backgroundColor: bg,
          padding: el.pad || undefined,
          boxShadow: isInteractive ? '0 4px 10px rgba(43,22,80,0.2)' : undefined,
        }}
      >
        {sprites.map((sprite, i) => (
          <span
            key={i}
            className={`block flex-1 transition-all duration-500 ${isInteractive && !busy ? 'aw-invite' : ''}`}
            style={{
              animationDelay: `${(posX * 7 + i * 13) % 50 / 10}s`,
              opacity: isHiding ? 0.6 : 1,
              transform: isHiding ? 'scale(0.75)' : undefined,
              filter: state.color ? `drop-shadow(0 0 10px ${state.color}) drop-shadow(0 0 22px ${state.color})` : undefined,
            }}
          >
            <Sprite sprite={sprite} pose={busy && sprite.actor && sprite.mood !== 'sleep' ? 'up' : undefined} />
          </span>
        ))}
        {!sprites.length && (isHotspot ? (
          !bubble && (
            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="w-7 h-7 rounded-full animate-hotspot-pulse
                              bg-gradient-to-br from-yellow-300/60 to-amber-400/50
                              shadow-lg shadow-yellow-400/30 border-2 border-yellow-200/60" />
            </span>
          )
        ) : displayContent)}
      </span>

      {isHotspot && bubble && (
        <span className="absolute left-1/2 bottom-[82%] -translate-x-1/2 z-50 pointer-events-none">
          <span className="block bg-white rounded-3xl px-5 py-2 text-2xl font-heading text-amber-900
                          shadow-aw-lg border-4 border-amber-200 whitespace-nowrap animate-speech-pop">
            {bubble}
          </span>
        </span>
      )}
      {state.count > 0 && (
        <span className="absolute -top-2 -right-2 bg-sun text-night text-2xl font-heading
                         w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
          {state.count}
        </span>
      )}
      {!isHotspot && isInteractive && !state.revealed && !state.dropped && (
        <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-sun animate-sparkle
                         shadow shadow-yellow-400" />
      )}
      <SparkleParticles active={state.sparkleKey > 0} />
      <SpeechBubble text={state.speechText} visible={state.speaking} />
    </button>
  );
}

// ─── One page ────────────────────────────────────────────────────

/** A page keeps its own play state, so leaving it wipes the slate clean. */
function StoryPage({ page, theatre, place }) {
  const [pageState, setPageState] = useState({});
  const [imgFailed, setImgFailed] = useState(false);
  const containerRef = useRef(null);
  const interactions = page.interactions || [];
  const showImage = page.image && !imgFailed;

  const dropZones = interactions.filter(i => i.type === 'drag-to-target' && !pageState[i.targetId]?.dropped);

  return (
    <>
      {showImage ? (
        <img src={page.image} alt="" className="absolute inset-0 w-full h-full object-cover"
             draggable={false} onError={() => setImgFailed(true)} />
      ) : theatre ? <Stage place={place} />
        : page.scene ? (typeof page.scene.type === 'function'
          ? cloneElement(page.scene, { transforms: pageState._sceneTransform || {} })
          : page.scene)
        : <div className={`absolute inset-0 bg-gradient-to-b ${page.bg}`} />}

      {/* The drawn cast stands above the words; painted pages use the whole screen */}
      <div ref={containerRef} className="absolute inset-x-0 top-0" style={{ bottom: theatre ? '11%' : 0 }}>
        {dropZones.map(i => <DropZone key={i.id} zone={i.data.dropZone} active />)}
        {(page.elements || []).map(el => (
          <InteractiveElement
            key={el.id}
            el={el}
            interactions={interactions}
            pageState={pageState}
            setPageState={setPageState}
            containerRef={containerRef}
            theatre={showImage ? undefined : theatre}
          />
        ))}
      </div>
    </>
  );
}

const pageTurn = {
  enter: dir => ({ x: dir > 0 ? '100%' : '-100%', rotate: dir * 2 }),
  rest: { x: 0, rotate: 0 },
  exit: dir => ({ x: dir > 0 ? '-100%' : '100%', rotate: dir * -2 }),
};

function RoundButton({ onClick, label, children, className = '' }) {
  return (
    <button onClick={onClick} aria-label={label}
      className={`aw-chunky pointer-events-auto shrink-0 w-20 h-20 rounded-full flex items-center justify-center
                  border-4 border-white shadow-aw-lg ${className}`}>
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="none" stroke="currentColor" strokeWidth="3.4"
           strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
    </button>
  );
}

// ─── Main StoryBook component ────────────────────────────────────

export default function StoryBook({ story, onComplete }) {
  const [[page, dir], setPosition] = useState([0, 1]);
  const touchStart = useRef(null);
  const lockedUntil = useRef(0);
  const celebratedRef = useRef(false);
  const { celebrate, CelebrationLayer } = useCelebration();
  const { burst, ParticleLayer } = useParticleBurst();

  const current = story.pages[page];
  const isLast = page === story.pages.length - 1;
  const audioSrc = story.audioDir ? `${story.audioDir}/page-${page + 1}.mp3` : undefined;

  const finish = useCallback(() => {
    if (celebratedRef.current) return;
    celebratedRef.current = true;
    burst(window.innerWidth / 2, window.innerHeight / 2 - 60, { count: 16, spread: 90, colors: ['#facc15', '#ec4899', '#38bdf8', '#22c55e'], shapes: ['star', 'heart', 'circle'] });
    celebrate({ message: 'The End! 🎉' });
    onComplete?.();
  }, [burst, celebrate, onComplete]);

  // Read each page aloud. The end-of-book party waits for the last words.
  useEffect(() => {
    const onEnd = isLast ? finish : undefined;
    // On opening a book, let its spoken title finish first
    const start = setTimeout(() => speak(current.text, audioSrc, onEnd), page === 0 ? 1100 : 500);
    // ...but never waits forever (no voice on this device, or a character interrupted)
    const fallback = isLast && setTimeout(finish, 9000 + current.text.length * 75);
    return () => { clearTimeout(start); clearTimeout(fallback); stopNarration(); };
  }, [page, isLast, current.text, audioSrc, finish]);

  useEffect(() => {
    window.addEventListener('arthur:bedtime', stopNarration);
    return () => window.removeEventListener('arthur:bedtime', stopNarration);
  }, []);

  // Have the next picture ready before it is needed
  useEffect(() => {
    const next = story.pages[page + 1]?.image;
    if (next) new Image().src = next;
  }, [page, story.pages]);

  const goTo = useCallback((next, direction) => {
    if (next < 0 || next >= story.pages.length || Date.now() < lockedUntil.current) return;
    lockedUntil.current = Date.now() + 450; // one swipe, one page
    playPageTurn();
    if (navigator.vibrate) navigator.vibrate(10);
    setPosition([next, direction]);
  }, [story.pages.length]);

  // Swipe to turn, unless the finger is carrying something across the page
  const onTouchStart = (e) => {
    touchStart.current = e.target.closest('[data-draggable]') ? null : e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(diff) > 60) goTo(page + (diff < 0 ? 1 : -1), diff < 0 ? 1 : -1);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#f6dfb4]" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <AnimatePresence initial={false} custom={dir}>
        <motion.div key={page} custom={dir} variants={pageTurn} initial="enter" animate="rest" exit="exit"
          transition={{ duration: 0.45, ease: [0.3, 0.9, 0.35, 1] }}
          className="absolute inset-0 overflow-hidden shadow-2xl">
          <StoryPage page={current} theatre={story.theatre} place={story.theatre && THEATRE[story.theatre].stage[page]} />
        </motion.div>
      </AnimatePresence>

      <BackButton />

      <div className="absolute inset-x-0 bottom-0 z-40 px-4 pointer-events-none"
           style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}>
        <div className="mx-auto max-w-5xl flex items-center gap-4">
          {page > 0 ? (
            <RoundButton onClick={() => goTo(page - 1, -1)} label="Page before" className="bg-aw-cream text-aw-amber">
              <path d="M15 5.5 8.5 12 15 18.5" />
            </RoundButton>
          ) : <div className="w-20 shrink-0" />}

          {/* The words double as the read-it-again button */}
          <button onClick={() => speak(current.text, audioSrc)} aria-label="Read it again"
            className="pointer-events-auto flex-1 min-h-[88px] bg-[#fffaf0]/95 rounded-[28px] px-6 pt-3 pb-4 shadow-aw-lg border-4 border-white
                       active:scale-[0.98] transition-transform">
            <span className="flex justify-center gap-2 mb-1.5" aria-hidden="true">
              {story.pages.map((_, i) => (
                <span key={i} className={`h-2.5 rounded-full transition-all duration-300 ${i === page ? 'w-7 bg-aw-amber' : i < page ? 'w-2.5 bg-aw-gold' : 'w-2.5 bg-amber-200'}`} />
              ))}
            </span>
            <span className="block text-[clamp(18px,2.5vmin,26px)] font-body font-semibold text-[#5b3413] leading-snug text-center">
              {current.text}
            </span>
          </button>

          {isLast ? (
            <RoundButton onClick={() => { playSuccess(); celebratedRef.current = false; goTo(0, -1); }} label="Read from the start"
              className="bg-leaf text-white">
              <path d="M5 12a7.2 7.2 0 1 0 2.4-5.4" /><path d="M7.6 2.6v4.4H12" />
            </RoundButton>
          ) : (
            <RoundButton onClick={() => goTo(page + 1, 1)} label="Next page" className="bg-aw-amber text-white aw-beat">
              <path d="M9 5.5 15.5 12 9 18.5" />
            </RoundButton>
          )}
        </div>
      </div>

      <CelebrationLayer />
      <ParticleLayer />
    </div>
  );
}
