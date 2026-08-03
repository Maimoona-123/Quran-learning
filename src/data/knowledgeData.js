export const DUAS = [
  {
    id: 'morning',
    category: 'Morning & Evening',
    title: 'Upon Waking Up',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur",
    translation: 'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.',
    reference: 'Sahih al-Bukhari',
  },
  {
    id: 'before-sleep',
    category: 'Morning & Evening',
    title: 'Before Sleeping',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allahumma amutu wa ahya',
    translation: 'In Your name, O Allah, I die and I live.',
    reference: 'Sahih al-Bukhari',
  },
  {
    id: 'before-meal',
    category: 'Meals',
    title: 'Before Eating',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah',
    translation: 'In the name of Allah.',
    reference: 'Sunan Abu Dawood',
  },
  {
    id: 'after-meal',
    category: 'Meals',
    title: 'After Eating',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration: "Alhamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah",
    translation: 'All praise is for Allah who fed me this and provided it without any might or power from myself.',
    reference: 'Sunan Abu Dawood',
  },
  {
    id: 'travel',
    category: 'Travel',
    title: 'Starting a Journey',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    transliteration: "Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun",
    translation: 'Glory to Him who has subjected this to us, and we could never have it (by our efforts). And to our Lord we will surely return.',
    reference: 'Sahih Muslim',
  },
  {
    id: 'entering-home',
    category: 'Home',
    title: 'Entering the Home',
    arabic: 'بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى رَبِّنَا تَوَكَّلْنَا',
    transliteration: "Bismillahi walajna wa bismillahi kharajna wa 'ala Rabbina tawakkalna",
    translation: 'In the name of Allah we enter, in the name of Allah we leave, and upon our Lord we place our trust.',
    reference: 'Sunan Abu Dawood',
  },
  {
    id: 'distress',
    category: 'Distress & Hardship',
    title: 'In Times of Anxiety',
    arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: 'La ilaha illa Anta, Subhanaka inni kuntu minaz-zalimin',
    translation: 'There is no god but You, glory be to You; indeed I was among the wrongdoers.',
    reference: "Qur'an 21:87 (Dua of Prophet Yunus AS)",
  },
  {
    id: 'forgiveness',
    category: 'Forgiveness',
    title: 'Seeking Forgiveness (Sayyid al-Istighfar)',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ',
    transliteration: 'Allahumma anta Rabbi la ilaha illa Anta, khalaqtani wa ana abduk',
    translation: 'O Allah, You are my Lord, there is no god but You. You created me and I am Your servant.',
    reference: 'Sahih al-Bukhari',
  },
  {
    id: 'entering-masjid',
    category: 'Masjid',
    title: 'Entering the Masjid',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration: 'Allahumma-ftah li abwaba rahmatik',
    translation: 'O Allah, open the gates of Your mercy for me.',
    reference: 'Sahih Muslim',
  },
  {
    id: 'protection',
    category: 'Protection',
    title: 'Morning & Evening Protection',
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: 'A`udhu bikalimatillahit-tammati min sharri ma khalaq',
    translation: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
    reference: 'Sahih Muslim',
  },
];

export const SALAH_GUIDE = {
  intro:
    'Salah (the ritual prayer) is performed five times daily and is the second pillar of Islam. Each prayer has a fixed number of obligatory rak\u2019ahs and a window of time in which it must be performed.',
  prayers: [
    { name: 'Fajr', rakahs: '2 (Fard)', time: 'From dawn until just before sunrise' },
    { name: 'Dhuhr', rakahs: '4 (Fard)', time: 'After the sun passes its zenith until Asr' },
    { name: 'Asr', rakahs: '4 (Fard)', time: 'Mid-afternoon until just before sunset' },
    { name: 'Maghrib', rakahs: '3 (Fard)', time: 'Just after sunset until twilight fades' },
    { name: "Isha", rakahs: '4 (Fard)', time: 'After twilight fades until midnight (or dawn)' },
  ],
  steps: [
    { title: 'Wudu (Ablution)', detail: 'Purify yourself with wudu, washing the hands, mouth, nose, face, arms, head, ears, and feet in order.' },
    { title: 'Niyyah (Intention)', detail: 'Face the Qibla and make a sincere intention in your heart for the specific prayer you are performing.' },
    { title: 'Takbiratul-Ihram', detail: 'Raise your hands and say "Allahu Akbar" to formally enter the prayer.' },
    { title: 'Qiyam (Standing) & Recitation', detail: 'Recite Surah Al-Fatihah, followed by another portion of the Qur\u2019an in the first two rak\u2019ahs.' },
    { title: 'Ruku (Bowing)', detail: 'Bow with your back straight, hands on your knees, saying "Subhana Rabbiyal Adheem" three times.' },
    { title: "Standing after Ruku", detail: 'Rise while saying "Sami Allahu liman hamidah", then "Rabbana lakal hamd".' },
    { title: 'Sujood (Prostration)', detail: 'Prostrate with forehead, nose, palms, knees and toes touching the ground, saying "Subhana Rabbiyal A\u2019la" three times.' },
    { title: 'Jalsa (Sitting between prostrations)', detail: 'Sit briefly, then perform a second prostration.' },
    { title: 'Tashahhud', detail: 'After every two rak\u2019ahs, sit and recite the Tashahhud; in the final rak\u2019ah continue with Salawat upon the Prophet \u2077.' },
    { title: 'Taslim', detail: 'Conclude the prayer by turning the head right then left, saying "Assalamu alaikum wa rahmatullah" each time.' },
  ],
};

export const RAMADAN_GUIDE = {
  intro:
    'Ramadan is the ninth month of the Islamic lunar calendar, in which fasting (Sawm) from dawn to sunset is obligatory upon every adult, healthy Muslim.',
  pillarsOfFast: [
    'Intention (Niyyah) to fast, ideally made before dawn.',
    'Abstaining from food, drink, and marital relations from Fajr until Maghrib.',
    'Guarding the tongue, eyes and behavior — fasting is as much spiritual as physical.',
  ],
  suhoorIftar: [
    { title: 'Suhoor', detail: 'The pre-dawn meal, eaten shortly before Fajr. The Prophet \u2077 encouraged delaying it slightly and described it as a source of blessing (barakah).' },
    { title: 'Iftar', detail: 'Breaking the fast promptly at sunset, traditionally with dates and water, followed by Maghrib prayer, then a full meal.' },
  ],
  iftarDua: {
    arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
    transliteration: "Dhahabaz-zama'u wabtallatil-'urooqu wa thabatal-ajru in sha' Allah",
    translation: 'The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.',
  },
  laylatulQadr:
    'Laylatul Qadr (the Night of Decree) is described in the Qur\u2019an as better than a thousand months. It is sought in the odd nights of the last ten nights of Ramadan, especially the 27th night, through extra prayer, Qur\u2019an recitation, and supplication.',
};

export const ISLAMIC_STORIES = [
  {
    id: 'elephant',
    title: 'The Year of the Elephant',
    summary:
      "The year Prophet Muhammad \u2077 was born, Abraha's army marched on Makkah with elephants to destroy the Kaabah. Allah sent flocks of birds dropping stones of baked clay, and the army was destroyed \u2014 an event described in Surah Al-Fil.",
  },
  {
    id: 'cave-companions',
    title: 'The People of the Cave (Ashab al-Kahf)',
    summary:
      'A group of young believers fled persecution and took refuge in a cave, where Allah caused them to sleep for what became centuries, protecting their faith \u2014 recounted in Surah Al-Kahf as a lesson in trust in Allah.',
  },
  {
    id: 'hijrah',
    title: 'The Hijrah to Madinah',
    summary:
      "Facing persecution in Makkah, the Prophet \u2077 and Abu Bakr (RA) migrated to Madinah, guided safely through the desert and a period hiding in the Cave of Thawr, marking the start of the Islamic calendar.",
  },
  {
    id: 'well-of-yusuf',
    title: "Yusuf (AS) and the Well",
    summary:
      "Prophet Yusuf's brothers, overcome with jealousy, cast him into a well. Through patience and trust in Allah, he rose from slavery and imprisonment to become a trusted minister of Egypt \u2014 detailed across Surah Yusuf.",
  },
  {
    id: 'ashab-al-ukhdood',
    title: 'The People of the Ditch',
    summary:
      "Mentioned in Surah Al-Buruj, believers were persecuted for their faith by being cast into a burning ditch, illustrating the high cost some paid to hold firmly to belief in Allah.",
  },
  {
    id: 'dhul-qarnayn',
    title: 'Dhul-Qarnayn and the Wall',
    summary:
      'A righteous, powerful ruler mentioned in Surah Al-Kahf who traveled far and built a great barrier to protect a people from Gog and Magog (Ya\u2019juj wa Ma\u2019juj), symbolizing justice paired with power.',
  },
];

export const PROPHETS = [
  { name: 'Adam (AS)', note: 'The first human being and prophet, taught the names of all things by Allah.' },
  { name: 'Idris (AS)', note: 'Described in the Qur\u2019an as truthful and raised to a high station.' },
  { name: 'Nuh (AS)', note: 'Called his people to monotheism for centuries; built the Ark to survive the Great Flood.' },
  { name: 'Hud (AS)', note: 'Sent to the people of \u2018Ad, warning them against arrogance and idolatry.' },
  { name: 'Salih (AS)', note: 'Sent to Thamud with the miracle of a she-camel as a sign.' },
  { name: 'Ibrahim (AS)', note: 'The "Friend of Allah" (Khalilullah), father of monotheism, builder of the Kaabah with Ismail (AS).' },
  { name: 'Lut (AS)', note: 'Warned the people of Sodom against their transgressions.' },
  { name: 'Ismail (AS)', note: 'Son of Ibrahim (AS), known for his patience and willingness to sacrifice for Allah.' },
  { name: 'Ishaq (AS)', note: 'Son of Ibrahim (AS), father of Ya\u2019qub (AS).' },
  { name: "Ya'qub (AS)", note: 'Also known as Israel; father of the twelve tribes, including Yusuf (AS).' },
  { name: 'Yusuf (AS)', note: 'Known for extraordinary patience through hardship, rising to a position of trust in Egypt.' },
  { name: 'Ayyub (AS)', note: 'Model of patience through severe illness and loss, eventually restored by Allah.' },
  { name: "Shu'ayb (AS)", note: 'Sent to the people of Madyan, emphasizing honesty in trade.' },
  { name: 'Musa (AS)', note: 'Given the Torah; led Bani Israel out of Egypt, confronting Pharaoh with clear signs.' },
  { name: 'Harun (AS)', note: 'Brother and support to Musa (AS) in conveying the message to Pharaoh.' },
  { name: 'Dhul-Kifl (AS)', note: 'Mentioned in the Qur\u2019an among the patient and righteous.' },
  { name: 'Dawud (AS)', note: 'Given the Zabur (Psalms); known for his beautiful voice and just rule.' },
  { name: 'Sulayman (AS)', note: 'Son of Dawud (AS), given dominion over jinn, animals, and the wind.' },
  { name: 'Ilyas (AS)', note: 'Called his people away from the worship of the idol Ba\u2019al.' },
  { name: "Al-Yasa (AS)", note: 'Successor to Ilyas (AS) in guiding Bani Israel.' },
  { name: 'Yunus (AS)', note: 'Swallowed by a great fish after leaving his people in frustration; his dua remains widely recited.' },
  { name: 'Zakariya (AS)', note: 'Devoted caretaker of Maryam (AS); prayed for a righteous child in old age.' },
  { name: 'Yahya (AS)', note: 'Son of Zakariya (AS), granted wisdom from childhood.' },
  { name: 'Isa (AS)', note: 'Given the Injeel; born miraculously to Maryam (AS), performed many signs by Allah\u2019s permission.' },
  { name: 'Muhammad \u2077', note: 'The final prophet and messenger, sent as a mercy to all of creation, completing the message of Islam.' },
];

export const HISTORY_TIMELINE = [
  { year: '570 CE', event: 'Birth of Prophet Muhammad \u2077 in Makkah, in the "Year of the Elephant".' },
  { year: '610 CE', event: 'First revelation received in the Cave of Hira; beginning of prophethood.' },
  { year: '622 CE', event: 'The Hijrah — migration to Madinah; start of the Islamic (Hijri) calendar.' },
  { year: '624 CE', event: 'The Battle of Badr, a pivotal early confrontation for the young Muslim community.' },
  { year: '630 CE', event: 'The Conquest of Makkah, achieved largely without bloodshed.' },
  { year: '632 CE', event: 'Passing of the Prophet \u2077; Abu Bakr (RA) becomes the first Caliph.' },
  { year: '632\u2013661 CE', event: 'The era of the Rightly-Guided Caliphs (Khulafa al-Rashidun): Abu Bakr, Umar, Uthman, and Ali (RA).' },
  { year: '661\u2013750 CE', event: 'The Umayyad Caliphate, expanding across North Africa, Spain, and Central Asia.' },
  { year: '750\u20131258 CE', event: 'The Abbasid Caliphate, a golden era of Islamic scholarship, science, and translation centered in Baghdad.' },
  { year: '1258 CE', event: 'The fall of Baghdad to the Mongols, a major turning point in classical Islamic history.' },
];

export const BASICS = {
  fivePillars: [
    { name: 'Shahada', detail: 'Testifying that there is no god but Allah and Muhammad \u2077 is His messenger.' },
    { name: 'Salah', detail: 'Performing five daily prayers.' },
    { name: 'Zakat', detail: 'Giving obligatory charity to those in need, typically 2.5% of eligible savings annually.' },
    { name: 'Sawm', detail: 'Fasting the month of Ramadan from dawn to sunset.' },
    { name: 'Hajj', detail: 'Pilgrimage to Makkah, obligatory once in a lifetime for those who are able.' },
  ],
  sixArticles: [
    'Belief in Allah',
    'Belief in the Angels',
    'Belief in the Revealed Books',
    'Belief in the Prophets and Messengers',
    'Belief in the Day of Judgment',
    'Belief in Qadr (Divine Decree)',
  ],
  quranFacts: [
    'The Qur\u2019an contains 114 Surahs (chapters) and 30 Juz (parts).',
    'It was revealed over approximately 23 years to Prophet Muhammad \u2077.',
    'Surahs are classified as Meccan or Medinan depending on where they were revealed.',
    'Surah Al-Fatihah is recited in every unit (rak\u2019ah) of the daily prayers.',
  ],
};
