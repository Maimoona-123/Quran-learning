# Noor Quran Academy 🌙

A premium, peaceful Islamic learning platform — Qur'an, Hadith, and Islamic
knowledge, guided by an AI teacher. Built with React, React Router, and
Tailwind CSS v4. **Pure frontend — no backend/server required.**

![theme](https://img.shields.io/badge/theme-cream%20%26%20gold-C6A45C) ![stack](https://img.shields.io/badge/stack-React%20%2B%20Vite%20%2B%20Tailwind-4A2C20)

## ✨ Features

- **Home & landing pages** — hero, feature showcase, testimonials, pricing,
  about, and contact pages, all public
- **Quran** — all 114 Surahs, live from the AlQuran Cloud API: Arabic
  (Uthmani script), English (Saheeh International) and Urdu (Jalandhry)
  translations, per-ayah and full-surah audio (Mishary Alafasy), bookmarking,
  ayah sharing, "continue reading", and a simplified **Tajweed color-coding**
  toggle
- **Quran Verse Search** — search the whole Qur'an by word or theme
- **Hifz Tracker** — mark each Surah as not-started / in-progress / memorized
- **Quizzes** — 6 categories &times; 10 questions (Qur'an, Hadith, Prophets,
  Fiqh, Duas & Manners, Islamic History) with scoring
- **Hadith Library** — the six major collections with search and detail view
- **Islamic Knowledge** — Daily Duas, Salah Guide, Ramadan Guide, Islamic
  Stories, Prophets' Stories, Islamic History, Basic Islamic Education
- **99 Names of Allah** — Asma-ul-Husna with search
- **Tasbeeh Counter** — dhikr counter with presets and daily totals
- **Zakat Calculator** — estimate annual Zakat
- **Prayer Times & Qibla** — live timings, Hijri date, and Qibla compass via
  the Aladhan API + your device location
- **AI Quran Teacher & Islamic Chatbot** — a rule-based assistant (no backend
  needed) that answers common Tajweed/Quran/Hadith/Fiqh questions instantly
- **Achievements** — 8 unlockable badges based on your local progress
- **Dark mode**, daily reading goals, streaks, and full learning history
- **Sidebar app shell** — once logged in, every tool lives behind a proper
  dashboard sidebar (desktop: fixed · mobile: slide-in drawer)
- **Auth** — demo-grade signup/login (see note below)

## 🎨 Design system

| Token | Value | Use |
|---|---|---|
| `--color-cream` | `#FBF6EC` (dark: `#1B120C`) | Page background |
| `--color-brown` / `--color-brown-deep` | `#4A2C20` / `#33190F` (flip in dark mode) | Headings, body text |
| `--color-onyx` / `--color-onyx-deep` | `#4A2C20` / `#33190F` (fixed) | Buttons, hero/footer panels |
| `--color-beige` / `--color-beige-dark` | `#D9C4A0` / `#C2A778` | Borders, cards |
| `--color-gold` / `--color-gold-soft` / `--color-gold-deep` | `#C6A45C` / `#DCC488` / `#A8823C` | Accents, CTAs |
| `--color-surface` | `#FFFFFF` (dark: `#241A12`) | Card backgrounds |

Typography: **Cormorant Garamond** (display/headings), **Manrope** (body),
**Amiri Quran** (Arabic verses), **Noto Naskh Arabic** (Urdu/Arabic UI text).
Dark mode is class-based (`.dark` on `<html>`, toggled from the sidebar) and
works by overriding the CSS custom properties above — most components need
no per-component dark styling since they reference these theme tokens.

## 🗂 Project structure

```
src/
  components/
    common/     SectionHeading, Reveal (scroll-in animation), CornerOrnament,
                AuthCard, ProtectedRoute
    layout/     Navbar, Footer, Layout (public pages) · Sidebar, AppLayout
                (sidebar shell for logged-in app pages)
    home/       Hero, FeatureGrid, AiHighlight, Testimonials, CtaBanner
    quran/      SurahCard, AyahCard, TajweedText
    chatbot/    ChatWindow (shared by AI Teacher + Islamic Chatbot)
  context/
    AuthContext.jsx         demo auth (localStorage only — no server)
    QuranDataContext.jsx    bookmarks, streak, daily goal, history, Hifz, quiz scores
    ThemeContext.jsx        dark/light mode toggle
  data/
    hadithData.js           6 collections, curated sample narrations
    knowledgeData.js         duas, salah guide, ramadan guide, stories,
                             prophets, history, basics
    quizData.js                quiz question bank (6 categories \u00d7 10 questions)
    badges.js                    gamification badge definitions + points formula
    asmaulHusna.js                 the 99 Names of Allah
  services/
    quranApi.js               AlQuran Cloud API client (Quran text/audio/search)
    aiService.js                rule-based offline AI assistant (no backend)
    prayerApi.js                   prayer times / Qibla / Hijri date (Aladhan API)
  utils/
    tajweed.js                simplified Tajweed color-coding rules
  pages/                    one file per route (Home/Features/Pricing/About/
                            Contact/Login/Signup are public; Dashboard/Quran/
                            Hadith/Knowledge/AI/Chatbot/Hifz/Quizzes/
                            PrayerTimes/Tasbeeh/Zakat/AsmaulHusna/VerseSearch
                            require login)
```

## 🚀 Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

That's it — no environment variables, no server, no API keys required.

## 🔐 About authentication

Signup/login are **pure frontend, demo-grade**: an account record is stored
in the browser's `localStorage`, purely to demo the dashboard/bookmarks/
progress UX. Passwords are **not hashed** and there is no server validating
anything — this is intentional so the whole app runs with zero setup.

**This is not secure for real users.** Before any real deployment, replace
`src/context/AuthContext.jsx` with calls to a real backend (hashed
passwords, sessions/JWT, email verification) — e.g. Supabase Auth, Firebase
Auth, Auth0, Clerk, or your own API.

## 🤖 About the AI assistant

The AI Quran Teacher and Islamic Chatbot are powered by a small rule-based
knowledge base in `src/services/aiService.js` — no external API call, no
backend, no API key. It matches keywords in the question (Tajweed, Zakat,
Salah, Ramadan, the 99 Names, etc.) and returns a relevant, pre-written
answer with a natural typing delay.

**To connect a real AI model later:** you'll need a backend to hold the API
key safely (never call Anthropic/OpenAI directly from frontend code — that
exposes your key to anyone using the site). `sendMessage()` in
`aiService.js` is the single function to change; keep its signature
(`(messages, mode) => Promise<string>`) and everything else keeps working.

## 📖 Data sources

- Qur'an text, translations, audio, and search: [AlQuran Cloud API](https://alquran.cloud/api) (free, public)
- Prayer times, Hijri date: [Aladhan API](https://aladhan.com/prayer-times-api) (free, public)
- Qibla direction: computed locally from device location (great-circle
  bearing to the Kaaba)
- Hadith, Duas, Salah/Ramadan guides, Prophets, history, basics, 99 Names,
  quizzes: static, editable in `src/data/`

## 🧱 Scaling ideas

- Add a real backend (any stack) for auth, so progress syncs across devices
- Connect a real AI model via a backend proxy (see above)
- Add a full Hadith database/API and full-text search
- Add Tafsir (verse commentary) as another API layer
- Add a cross-user leaderboard (needs a backend to aggregate points)
- Internationalize the UI (`react-i18next`) for Urdu/Arabic UI translations
- Add PWA support for offline Quran reading
