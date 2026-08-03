// Pure frontend AI assistant — no backend/server involved. This answers
// common Quran/Tajweed/Islamic questions with a small rule-based knowledge
// base and a natural typing delay, so the chat UI is fully functional with
// zero setup. It intentionally does NOT call any external AI API — wiring
// up a real model would require a backend to hold an API key safely (never
// put a model API key in frontend code, since anyone could read it from the
// browser).

const KNOWLEDGE_BASE = [
  {
    keywords: ['tajweed', 'pronunciation', 'makhraj', 'articulation'],
    reply:
      "Tajweed is the science of reciting the Qur'an correctly. Three starting points help most beginners:\n\n1. **Makharij (articulation points)** — where each letter originates (throat, tongue, lips).\n2. **Ghunnah** — the nasal sound held for 2 counts on ن and م when they carry a shaddah, or in noon/meem sakinah rules like Ikhfa and Iqlab.\n3. **Madd (elongation)** — natural madd is held 2 counts; some madd letters extend to 4–6 counts depending on the rule.\n\nTry reciting Surah Al-Fatihah slowly, letter by letter, and use the audio player on any Surah page to shadow a qualified reciter (Mishary Alafasy). Try the Tajweed Colors toggle in the Quran reader too — it highlights Ghunnah, Qalqalah, and Madd letters for you. Would you like a short daily Tajweed drill?",
  },
  {
    keywords: ['pillars of islam', 'five pillars', '5 pillars'],
    reply:
      'The Five Pillars of Islam are:\n\n1. **Shahada** — the testimony of faith\n2. **Salah** — five daily prayers\n3. **Zakat** — obligatory charity\n4. **Sawm** — fasting in Ramadan\n5. **Hajj** — pilgrimage to Makkah, once in a lifetime if able\n\nWant me to walk you through any one of these in more depth?',
  },
  {
    keywords: ['pillars of iman', 'articles of faith', 'six pillars of faith'],
    reply:
      'The six articles of faith (Iman) are belief in: Allah, His Angels, His Books, His Messengers, the Day of Judgment, and Qadr (divine decree, both good and what appears difficult).',
  },
  {
    keywords: ['how to pray', 'salah steps', 'how to perform salah', 'namaz'],
    reply:
      "Here is a simple outline of Salah:\n\n1. Make Wudu (ablution)\n2. Face the Qibla and make intention (Niyyah)\n3. Say Takbir (Allahu Akbar) to begin\n4. Recite Al-Fatihah, then another Surah (first two rak'ahs)\n5. Bow (Ruku), then stand\n6. Prostrate twice (Sujood) with a brief sitting between\n7. Repeat for the remaining rak'ahs, finishing with Tashahhud and Salam\n\nCheck the full **Salah Guide** page (Knowledge section) for prayer-by-prayer detail and timings, or the **Prayer Times & Qibla** tool for today's exact timings.",
  },
  {
    keywords: ['ramadan', 'fasting', 'sawm', 'iftar', 'suhoor'],
    reply:
      "Ramadan fasting (Sawm) runs from dawn (Fajr) to sunset (Maghrib): abstaining from food, drink, and marital relations, while increasing prayer, Qur'an recitation, and charity. Suhoor (pre-dawn meal) is recommended and sunnah; Iftar (breaking the fast) is best done promptly at sunset, traditionally with dates and water. See the **Ramadan Guide** page for the daily dua and Laylatul Qadr guidance.",
  },
  {
    keywords: ['dua', 'supplication', 'travel dua', 'morning dua', 'evening dua'],
    reply:
      "The **Daily Duas** page has categorized supplications (morning/evening, meals, travel, distress) with Arabic, transliteration, and translation. Which occasion would you like a dua for right now?",
  },
  {
    keywords: ['bukhari', 'muslim', 'abu dawood', 'tirmidhi', 'nasai', 'ibn majah', 'hadith'],
    reply:
      "The six major Hadith collections (Kutub al-Sittah) are Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawood, Jami at-Tirmidhi, Sunan an-Nasa'i, and Sunan Ibn Majah. You can browse and search them in the **Hadith Library** section of the app.",
  },
  {
    keywords: ['prophet', 'nabi', 'messenger'],
    reply:
      "Islam teaches that Allah sent many prophets, 25 of whom are named in the Qur'an, from Adam to Muhammad ﷺ, the final messenger. Visit **Prophets' Stories** in the Islamic Knowledge section for a full list and short summaries — or try the Prophets quiz!",
  },
  {
    keywords: ['zakat', 'nisab'],
    reply:
      "Zakat is obligatory charity — typically 2.5% of eligible wealth held above the Nisab threshold for one lunar year. Try the **Zakat Calculator** tool in the sidebar to estimate yours.",
  },
  {
    keywords: ['name of allah', 'names of allah', 'asma', 'husna'],
    reply:
      "Allah has 99 Beautiful Names (Asma-ul-Husna), each describing an attribute of His perfection — like Ar-Rahman (The Most Compassionate) and Al-'Alim (The All-Knowing). Browse all 99 with meanings on the **99 Names of Allah** page.",
  },
  {
    keywords: ['dhikr', 'tasbeeh', 'subhanallah', 'astaghfirullah'],
    reply:
      "Dhikr (remembrance of Allah) is a simple, powerful daily practice — phrases like SubhanAllah, Alhamdulillah, and Allahu Akbar are traditionally repeated 33 or 99 times. Try the **Tasbeeh Counter** tool to keep count.",
  },
  {
    keywords: ['meaning of', 'tafsir', 'explain this verse', 'explain verse'],
    reply:
      "I'd be glad to help explain a verse. Please share the Surah name/number and Ayah number (e.g. 'Surah Al-Baqarah, Ayah 255'), and I'll walk you through its meaning, context of revelation, and key lessons.",
  },
];

const DEFAULT_TEACHER_REPLY =
  "That's a thoughtful question. I can help with Tajweed basics, verse explanations, the Five Pillars, Salah steps, Zakat, the 99 Names, and daily lesson suggestions — try asking about one of those, or explore the sidebar tools for more.";

const DEFAULT_CHATBOT_REPLY =
  "Good question. I can share guidance on duas, Salah, fasting, Hadith collections, the Prophets, Zakat, dhikr, and basic Fiqh topics — ask me about one of those, or explore the sidebar tools for more.";

function ruleBasedReply(userText, mode) {
  const lower = userText.toLowerCase();
  const hit = KNOWLEDGE_BASE.find((entry) => entry.keywords.some((k) => lower.includes(k)));
  if (hit) return hit.reply;
  return mode === 'teacher' ? DEFAULT_TEACHER_REPLY : DEFAULT_CHATBOT_REPLY;
}

/**
 * Send a chat message and get a reply. Pure frontend — resolves locally
 * from the rule-based knowledge base above, with a natural typing delay.
 * @param {Array<{role: 'user'|'assistant', content: string}>} messages - full conversation so far
 * @param {'teacher'|'chatbot'} mode
 * @returns {Promise<string>}
 */
export async function sendMessage(messages, mode = 'chatbot') {
  const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';

  // Simulate a natural thinking delay
  await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 500));
  return ruleBasedReply(lastUserMessage, mode);
}

export const DAILY_LESSON_SUGGESTIONS = [
  { title: 'Memorize Surah Al-Fatihah', level: 'Beginner', focus: 'Memorization' },
  { title: 'Noon & Meem Sakinah rules', level: 'Beginner', focus: 'Tajweed' },
  { title: 'Reflect on Ayat al-Kursi (2:255)', level: 'Intermediate', focus: 'Tafsir' },
  { title: 'Practice Madd letters in Surah Yasin', level: 'Intermediate', focus: 'Tajweed' },
  { title: 'Read the story of Prophet Yusuf (AS)', level: 'All levels', focus: 'Seerah & Stories' },
  { title: 'Learn the Qalqalah letters', level: 'Beginner', focus: 'Tajweed' },
];
