// A simplified, educational Tajweed color-coding pass — NOT a scholarly
// grade Tajweed engine. It highlights three common, visually-teachable
// patterns directly from the Uthmani Unicode text using its diacritics:
//
//   - Ghunnah   (noon/meem + shaddah ّ)      → green
//   - Qalqalah  (ق ط ب ج د + sukun ْ)         → blue
//   - Madd      (ا و ي acting as elongation) → gold
//
// Renders the ayah as an array of React-friendly segments so callers can
// map them straight into <span> elements.

const SHADDAH = '\u0651';
const SUKUN = '\u0652';
const QALQALAH_LETTERS = new Set(['ق', 'ط', 'ب', 'ج', 'د']);
const MADD_LETTERS = new Set(['ا', 'و', 'ي']);
const GHUNNAH_LETTERS = new Set(['ن', 'م']);

export function tajweedSegments(text) {
  const chars = Array.from(text);
  const segments = [];
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];
    const next = chars[i + 1];

    // Ghunnah: ن or م immediately followed by a shaddah
    if (GHUNNAH_LETTERS.has(ch) && next === SHADDAH) {
      segments.push({ text: ch + next, type: 'ghunnah' });
      i += 2;
      continue;
    }

    // Qalqalah: one of the qalqalah letters followed by a sukun
    if (QALQALAH_LETTERS.has(ch) && next === SUKUN) {
      segments.push({ text: ch + next, type: 'qalqalah' });
      i += 2;
      continue;
    }

    // Madd: alif/waw/ya used as a long-vowel elongation (simplified: treat
    // any of these letters not immediately carrying their own diacritic as
    // an elongation letter)
    if (MADD_LETTERS.has(ch) && !isDiacritic(next)) {
      segments.push({ text: ch, type: 'madd' });
      i += 1;
      continue;
    }

    // Default: accumulate plain text until the next special case
    let plain = ch;
    let j = i + 1;
    while (
      j < chars.length &&
      !(GHUNNAH_LETTERS.has(chars[j]) && chars[j + 1] === SHADDAH) &&
      !(QALQALAH_LETTERS.has(chars[j]) && chars[j + 1] === SUKUN) &&
      !(MADD_LETTERS.has(chars[j]) && !isDiacritic(chars[j + 1]))
    ) {
      plain += chars[j];
      j += 1;
    }
    segments.push({ text: plain, type: 'plain' });
    i = j;
  }

  return segments;
}

function isDiacritic(ch) {
  if (!ch) return false;
  const code = ch.codePointAt(0);
  return code >= 0x064b && code <= 0x0652;
}
