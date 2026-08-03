// Quran data service
// Uses the free, public AlQuran Cloud API (https://alquran.cloud/api) for
// authentic Arabic text (Uthmani script), translations, and audio recitation.
// A small static fallback list is provided so the Surah index still renders
// something useful if the network request fails (e.g. offline demo).

const BASE_URL = 'https://api.alquran.cloud/v1';

// Editions requested together in a single call for efficiency:
//  - quran-uthmani : original Arabic text
//  - en.sahih      : Saheeh International English translation
//  - ur.jalandhry  : Fateh Muhammad Jalandhry Urdu translation
//  - ar.alafasy    : Mishary Rashid Alafasy audio recitation
const EDITIONS = 'quran-uthmani,en.sahih,ur.jalandhry,ar.alafasy';

const FALLBACK_SURAH_LIST = [
  { number: 1, name: 'سورة الفاتحة', englishName: 'Al-Fatihah', englishNameTranslation: 'The Opening', numberOfAyahs: 7, revelationType: 'Meccan' },
  { number: 2, name: 'سورة البقرة', englishName: 'Al-Baqarah', englishNameTranslation: 'The Cow', numberOfAyahs: 286, revelationType: 'Medinan' },
  { number: 18, name: 'سورة الكهف', englishName: 'Al-Kahf', englishNameTranslation: 'The Cave', numberOfAyahs: 110, revelationType: 'Meccan' },
  { number: 36, name: 'سورة يس', englishName: 'Ya-Sin', englishNameTranslation: 'Ya Sin', numberOfAyahs: 83, revelationType: 'Meccan' },
  { number: 55, name: 'سورة الرحمن', englishName: 'Ar-Rahman', englishNameTranslation: 'The Beneficent', numberOfAyahs: 78, revelationType: 'Medinan' },
  { number: 67, name: 'سورة الملك', englishName: 'Al-Mulk', englishNameTranslation: 'The Sovereignty', numberOfAyahs: 30, revelationType: 'Meccan' },
  { number: 112, name: 'سورة الإخلاص', englishName: 'Al-Ikhlas', englishNameTranslation: 'The Sincerity', numberOfAyahs: 4, revelationType: 'Meccan' },
  { number: 113, name: 'سورة الفلق', englishName: 'Al-Falaq', englishNameTranslation: 'The Dawn', numberOfAyahs: 5, revelationType: 'Meccan' },
  { number: 114, name: 'سورة الناس', englishName: 'An-Nas', englishNameTranslation: 'Mankind', numberOfAyahs: 6, revelationType: 'Meccan' },
];

async function safeJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function getSurahList() {
  try {
    const json = await safeJson(`${BASE_URL}/surah`);
    return json.data;
  } catch (err) {
    console.warn('Falling back to static surah list:', err.message);
    return FALLBACK_SURAH_LIST;
  }
}

// Returns a normalized array of ayahs for a surah, each with:
// { number, numberInSurah, arabic, english, urdu, audio }
export async function getSurahDetail(number) {
  const json = await safeJson(`${BASE_URL}/surah/${number}/editions/${EDITIONS}`);
  const [arabicEd, englishEd, urduEd, audioEd] = json.data;

  const ayahs = arabicEd.ayahs.map((ayah, idx) => ({
    number: ayah.number,
    numberInSurah: ayah.numberInSurah,
    arabic: ayah.text,
    english: englishEd.ayahs[idx]?.text ?? '',
    urdu: urduEd.ayahs[idx]?.text ?? '',
    audio: audioEd.ayahs[idx]?.audio ?? '',
  }));

  return {
    number: arabicEd.number,
    name: arabicEd.name,
    englishName: arabicEd.englishName,
    englishNameTranslation: arabicEd.englishNameTranslation,
    revelationType: arabicEd.revelationType,
    numberOfAyahs: arabicEd.numberOfAyahs,
    ayahs,
  };
}

export async function searchQuran(keyword) {
  try {
    const json = await safeJson(`${BASE_URL}/search/${encodeURIComponent(keyword)}/all/en.sahih`);
    return json.data.matches ?? [];
  } catch (err) {
    console.warn('Quran search failed:', err.message);
    return [];
  }
}

export function surahAudioFullUrl(number) {
  // Full-surah recitation stream (Mishary Alafasy), used for continuous playback
  return `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${number}.mp3`;
}
