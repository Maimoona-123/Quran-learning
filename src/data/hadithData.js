// Curated sample of well-known, widely authenticated narrations for demo
// purposes across the six major collections (Kutub al-Sittah). For a
// production deployment, replace/extend this with a full Hadith database or
// API (e.g. sunnah.com API) — see README.

export const HADITH_COLLECTIONS = [
  { id: 'bukhari', name: 'Sahih al-Bukhari', compiler: 'Imam Muhammad al-Bukhari', count: '~7,275 narrations' },
  { id: 'muslim', name: 'Sahih Muslim', compiler: 'Imam Muslim ibn al-Hajjaj', count: '~7,500 narrations' },
  { id: 'abudawood', name: 'Sunan Abu Dawood', compiler: 'Imam Abu Dawood', count: '~5,274 narrations' },
  { id: 'tirmidhi', name: 'Jami at-Tirmidhi', compiler: 'Imam at-Tirmidhi', count: '~3,956 narrations' },
  { id: 'nasai', name: "Sunan an-Nasa'i", compiler: "Imam an-Nasa'i", count: '~5,758 narrations' },
  { id: 'ibnmajah', name: 'Sunan Ibn Majah', compiler: 'Imam Ibn Majah', count: '~4,341 narrations' },
];

export const HADITHS = [
  {
    id: 'bukhari-1',
    collection: 'bukhari',
    number: '1',
    category: 'Faith & Intention',
    arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    english: 'Actions are judged by intentions, and every person will get the reward according to what he intended.',
    narrator: "Umar ibn al-Khattab (RA)",
    reference: 'Sahih al-Bukhari 1',
  },
  {
    id: 'bukhari-2',
    collection: 'bukhari',
    number: '13',
    category: 'Brotherhood',
    arabic: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
    english: 'None of you truly believes until he loves for his brother what he loves for himself.',
    narrator: 'Anas ibn Malik (RA)',
    reference: 'Sahih al-Bukhari 13',
  },
  {
    id: 'bukhari-3',
    collection: 'bukhari',
    number: '6018',
    category: 'Manners',
    arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    english: 'Whoever believes in Allah and the Last Day should speak good or remain silent.',
    narrator: 'Abu Hurairah (RA)',
    reference: 'Sahih al-Bukhari 6018',
  },
  {
    id: 'bukhari-4',
    collection: 'bukhari',
    number: '5027',
    category: "Qur'an",
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    english: 'The best among you is the one who learns the Quran and teaches it.',
    narrator: "Uthman ibn Affan (RA)",
    reference: 'Sahih al-Bukhari 5027',
  },
  {
    id: 'bukhari-5',
    collection: 'bukhari',
    number: '52',
    category: 'Faith & Intention',
    arabic: 'الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ وَبَيْنَهُمَا مُشَبَّهَاتٌ',
    english: 'That which is lawful is clear, and that which is unlawful is clear, and between the two are doubtful matters.',
    narrator: "Nu'man ibn Bashir (RA)",
    reference: 'Sahih al-Bukhari 52',
  },
  {
    id: 'muslim-1',
    collection: 'muslim',
    number: '2564',
    category: 'Manners',
    arabic: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
    english: 'Cleanliness/purification is half of faith.',
    narrator: 'Abu Malik al-Ashari (RA)',
    reference: 'Sahih Muslim 223',
  },
  {
    id: 'muslim-2',
    collection: 'muslim',
    number: '2699',
    category: 'Charity',
    arabic: 'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ',
    english: 'Whoever relieves a believer of a hardship in this world, Allah will relieve him of a hardship on the Day of Judgment.',
    narrator: 'Abu Hurairah (RA)',
    reference: 'Sahih Muslim 2699',
  },
  {
    id: 'muslim-3',
    collection: 'muslim',
    number: '45',
    category: 'Faith & Intention',
    arabic: 'مَنْ رَأَى مِنْكُمْ مُنْكَرًا فَلْيُغَيِّرْهُ بِيَدِهِ',
    english: 'Whoever among you sees an evil, let him change it with his hand; if he cannot, then with his tongue; if he cannot, then with his heart, and that is the weakest of faith.',
    narrator: 'Abu Sa`id al-Khudri (RA)',
    reference: 'Sahih Muslim 49',
  },
  {
    id: 'muslim-4',
    collection: 'muslim',
    number: '2588',
    category: 'Manners',
    arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ',
    english: 'Whoever believes in Allah and the Last Day should honor his guest.',
    narrator: 'Abu Hurairah (RA)',
    reference: 'Sahih Muslim 47',
  },
  {
    id: 'muslim-5',
    collection: 'muslim',
    number: '2664',
    category: 'Faith & Intention',
    arabic: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ',
    english: 'The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.',
    narrator: 'Abu Hurairah (RA)',
    reference: 'Sahih Muslim 2664',
  },
  {
    id: 'abudawood-1',
    collection: 'abudawood',
    number: '4941',
    category: 'Manners',
    arabic: 'لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا وَيُوَقِّرْ كَبِيرَنَا',
    english: 'He is not one of us who does not have mercy on our young and does not respect our elders.',
    narrator: 'Abdullah ibn Amr (RA)',
    reference: 'Sunan Abu Dawood 4943',
  },
  {
    id: 'abudawood-2',
    collection: 'abudawood',
    number: '4800',
    category: 'Manners',
    arabic: 'أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا',
    english: 'The believers who show the most perfect faith are those who have the best character.',
    narrator: 'Abu Hurairah (RA)',
    reference: 'Sunan Abu Dawood 4682',
  },
  {
    id: 'abudawood-3',
    collection: 'abudawood',
    number: '1452',
    category: "Qur'an",
    arabic: 'اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ',
    english: "Recite the Qur'an, for it will come as an intercessor for its companions on the Day of Judgment.",
    narrator: 'Abu Umamah (RA)',
    reference: 'Sunan Abu Dawood (via Muslim 804)',
  },
  {
    id: 'tirmidhi-1',
    collection: 'tirmidhi',
    number: '1924',
    category: 'Manners',
    arabic: 'مَنْ لَا يَرْحَمِ النَّاسَ لَا يَرْحَمْهُ اللَّهُ',
    english: 'He who does not show mercy to people, Allah will not show mercy to him.',
    narrator: 'Jarir ibn Abdullah (RA)',
    reference: 'Jami at-Tirmidhi 1923',
  },
  {
    id: 'tirmidhi-2',
    collection: 'tirmidhi',
    number: '2317',
    category: 'Manners',
    arabic: 'مَنْ صَمَتَ نَجَا',
    english: 'Whoever remains silent (from evil speech) is saved.',
    narrator: 'Abdullah ibn Amr (RA)',
    reference: 'Jami at-Tirmidhi 2501',
  },
  {
    id: 'tirmidhi-3',
    collection: 'tirmidhi',
    number: '2687',
    category: "Qur'an",
    arabic: 'مَنْ سَلَكَ طَرِيقًا يَطْلُبُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
    english: 'Whoever follows a path in pursuit of knowledge, Allah makes easy for him a path to Paradise.',
    narrator: 'Abu Hurairah (RA)',
    reference: 'Jami at-Tirmidhi 2646',
  },
  {
    id: 'nasai-1',
    collection: 'nasai',
    number: '3316',
    category: 'Charity',
    arabic: 'كُلُّ مَعْرُوفٍ صَدَقَةٌ',
    english: 'Every act of goodness is charity.',
    narrator: 'Jabir ibn Abdullah / Hudhayfah (RA)',
    reference: "Sunan an-Nasa'i (via Muslim 1005)",
  },
  {
    id: 'nasai-2',
    collection: 'nasai',
    number: '3316',
    category: 'Manners',
    arabic: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
    english: 'The Muslim is the one from whose tongue and hand other people are safe.',
    narrator: 'Abdullah ibn Amr (RA)',
    reference: "Sunan an-Nasa'i (via Bukhari 10)",
  },
  {
    id: 'ibnmajah-1',
    collection: 'ibnmajah',
    number: '224',
    category: "Qur'an",
    arabic: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ',
    english: 'Seeking knowledge is an obligation upon every Muslim.',
    narrator: 'Anas ibn Malik (RA)',
    reference: 'Sunan Ibn Majah 224',
  },
  {
    id: 'ibnmajah-2',
    collection: 'ibnmajah',
    number: '3993',
    category: 'Faith & Intention',
    arabic: 'كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ',
    english: 'Be in this world as if you were a stranger or a traveler passing through.',
    narrator: 'Abdullah ibn Umar (RA)',
    reference: 'Sunan Ibn Majah (via Bukhari 6416)',
  },
];

export function getHadithsByCollection(collectionId) {
  return HADITHS.filter((h) => h.collection === collectionId);
}

export function searchHadiths(query) {
  const q = query.trim().toLowerCase();
  if (!q) return HADITHS;
  return HADITHS.filter(
    (h) =>
      h.english.toLowerCase().includes(q) ||
      h.category.toLowerCase().includes(q) ||
      h.narrator.toLowerCase().includes(q) ||
      h.reference.toLowerCase().includes(q)
  );
}
