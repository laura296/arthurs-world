/**
 * Shared narration helper with smart voice selection.
 * Picks the best available device voice for children's story reading.
 */
import { isMuted } from '../lib/audio';

// Preferred voices ranked by quality for storytelling (warm, clear, British first)
const PREFERRED_VOICES = [
  /^(Serena|Kate|Stephanie|Martha)\b.*(Premium|Enhanced)/i, // iPad/Mac downloads
  /^(Serena|Kate|Stephanie|Martha)\b/i,
  /^Google UK English Female/,
  /^Microsoft (Sonia|Libby|Hazel)/,
  /^Daniel\b/,                                               // iPad's built-in British voice
  /^(Samantha|Karen|Moira|Fiona)\b/,
  /^Google US English/,
];

let cachedVoice = null;

function pickVoice() {
  if (cachedVoice) return cachedVoice;
  const english = (window.speechSynthesis?.getVoices() || []).filter(v => /^en/i.test(v.lang));
  for (const name of PREFERRED_VOICES) {
    cachedVoice = english.find(v => name.test(v.name));
    if (cachedVoice) return cachedVoice;
  }
  cachedVoice = english.find(v => /en[-_]GB/i.test(v.lang)) || english[0] || null;
  return cachedVoice;
}

// Pre-warm the voice list (it loads in the background)
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => { cachedVoice = null; };
}

let current = null; // held so Safari cannot garbage-collect it mid-sentence

/** @param {Function} [onEnd] called when the voice finishes (not when it is interrupted) */
export function speakText(text, onEnd) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voice = pickVoice();
  if (voice) u.voice = voice;
  u.rate = 0.88;
  u.pitch = 1.05;
  u.lang = voice?.lang || 'en-GB';
  u.onend = () => { if (current === u) { current = null; onEnd?.(); } };
  current = u;
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  current = null;
  window.speechSynthesis?.cancel();
}

/** True while a story or character is talking. */
export function isSpeaking() {
  return !!window.speechSynthesis?.speaking;
}

/** Say the name of a thing that was tapped: how a pre-reader knows what it is. Silent in Quiet mode. */
export function sayLabel(text) {
  if (!isMuted()) speakText(text);
}
