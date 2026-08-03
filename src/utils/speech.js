// Uses the browser's built-in Web Speech API (SpeechSynthesis) to speak
// Arabic text aloud. Pure frontend — no audio files, no backend, no API key.
//
// Two known browser quirks are worked around here:
// 1. Voices load asynchronously — `getVoices()` can return an empty array
//    on the very first call, so we cache + refresh on `voiceschanged`.
// 2. Chrome/Edge can silently drop an utterance if it's garbage-collected
//    before it finishes, or if `speak()` is called immediately after
//    `cancel()`. We keep a module-level reference alive and add a tiny delay.

let cachedVoices = [];
let activeUtterance = null; // kept alive to avoid premature GC

function loadVoices() {
  if (!window.speechSynthesis) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length) cachedVoices = voices;
  return cachedVoices;
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function pickArabicVoice() {
  const voices = loadVoices();
  return (
    voices.find((v) => v.lang?.toLowerCase().startsWith('ar')) ||
    voices.find((v) => v.name?.toLowerCase().includes('arabic')) ||
    null
  );
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** True once the browser reports at least one Arabic voice is installed. */
export function hasArabicVoice() {
  return Boolean(pickArabicVoice());
}

/**
 * Speak Arabic text aloud. Returns false immediately if unsupported.
 * @param {string} text
 * @param {{ onStart?: () => void, onEnd?: () => void, rate?: number }} [opts]
 */
export function speakArabic(text, opts = {}) {
  if (!isSpeechSupported()) return false;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  activeUtterance = utterance; // prevent garbage collection mid-speech

  const arabicVoice = pickArabicVoice();
  if (arabicVoice) utterance.voice = arabicVoice;
  utterance.lang = arabicVoice?.lang || 'ar-SA';
  utterance.rate = opts.rate ?? 0.8;
  utterance.onstart = () => opts.onStart?.();
  utterance.onend = () => {
    opts.onEnd?.();
    activeUtterance = null;
  };
  utterance.onerror = () => {
    opts.onEnd?.();
    activeUtterance = null;
  };

  // A short delay avoids a Chrome/Edge bug where speak() called immediately
  // after cancel() is silently ignored.
  setTimeout(() => {
    window.speechSynthesis.speak(utterance);
  }, 60);

  return true;
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel();
  activeUtterance = null;
}