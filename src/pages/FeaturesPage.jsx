import { Link } from 'react-router-dom';
import {
  BookOpenText,
  ScrollText,
  GraduationCap,
  Bot,
  MessageCircle,
  BookMarked,
  ListChecks,
  Compass,
  Trophy,
  Moon,
  Search,
  Sparkle,
  CircleDot,
  Coins,
} from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/common/Reveal';

const FEATURES = [
  {
    icon: BookOpenText,
    title: 'Quran Reader',
    desc: 'All 114 Surahs in Arabic (Uthmani script) with English & Urdu translations, verse-by-verse and full-surah audio, bookmarking, ayah sharing, and a simplified Tajweed color-coding guide.',
  },
  {
    icon: BookMarked,
    title: 'Hifz Tracker',
    desc: 'Mark every Surah as not-started, in-progress, or memorized. Watch your memorization count grow and pick up right where you left off.',
  },
  {
    icon: ListChecks,
    title: 'Quizzes',
    desc: "Test yourself with multiple-choice quizzes across the Qur'an, Hadith, Prophets, and basic Fiqh — with instant scoring and best-score tracking.",
  },
  {
    icon: ScrollText,
    title: 'Hadith Library',
    desc: 'Search and read from the six major collections — Bukhari, Muslim, Abu Dawood, Tirmidhi, An-Nasa\u2019i, and Ibn Majah — with Arabic text and translation.',
  },
  {
    icon: GraduationCap,
    title: 'Islamic Knowledge',
    desc: 'Daily Duas, a step-by-step Salah Guide, Ramadan Guide, Islamic Stories, Prophets\u2019 Stories, Islamic History, and Basic Islamic Education.',
  },
  {
    icon: Bot,
    title: 'AI Quran Teacher',
    desc: 'Ask for verse explanations, Tajweed help, and a personalised daily lesson plan — patient, beginner-friendly guidance whenever you need it.',
  },
  {
    icon: MessageCircle,
    title: 'Islamic Chatbot',
    desc: 'A general-purpose assistant for questions about Islam, history, duas, manners, and basic Fiqh, with chat history and a clear-chat option.',
  },
  {
    icon: Compass,
    title: 'Prayer Times & Qibla',
    desc: "Live prayer timings and today's Hijri date based on your location, plus a Qibla compass pointing you toward the Kaaba.",
  },
  {
    icon: Trophy,
    title: 'Achievements & Leaderboard',
    desc: 'Earn badges for streaks, memorization, and quiz milestones, and see how your points compare on the community leaderboard.',
  },
  {
    icon: Moon,
    title: 'Dark Mode & Daily Goals',
    desc: 'A calm dark theme for night reading, plus a daily ayah-reading goal with streaks and a full reading history.',
  },
  {
    icon: Search,
    title: 'Quran Verse Search',
    desc: 'Search the entire Qur\u2019an by word or theme \u2014 patience, mercy, gratitude \u2014 and jump straight to the verse.',
  },
  {
    icon: Sparkle,
    title: '99 Names of Allah',
    desc: 'Browse and search Asma-ul-Husna, the 99 Beautiful Names of Allah, with Arabic and meaning.',
  },
  {
    icon: CircleDot,
    title: 'Tasbeeh Counter',
    desc: 'A simple, satisfying dhikr counter with presets (33/99/100), daily totals, and gentle vibration feedback.',
  },
  {
    icon: Coins,
    title: 'Zakat Calculator',
    desc: 'Estimate your annual Zakat across cash, gold, silver, and investments against your Nisab threshold.',
  },
];

export default function FeaturesPage() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Everything Included"
          arabicEyebrow="كل الميزات"
          title="One platform, your whole Quran journey"
          subtitle="Every tool you need to read, understand, memorize, and live the Qur'an and Sunnah — built into a single, peaceful experience."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={(i % 3) * 100}>
              <div className="h-full p-7 rounded-2xl bg-surface/70 border border-beige/70 hover:border-gold-deep/50 hover:-translate-y-1 transition-all duration-300">
                <span className="w-12 h-12 rounded-xl bg-onyx flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-gold-soft" strokeWidth={1.6} />
                </span>
                <h3 className="font-display text-xl font-semibold text-brown-deep mb-2">{title}</h3>
                <p className="text-sm text-brown/65 leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-onyx text-cream font-semibold shadow-lg hover:bg-onyx-deep hover:shadow-xl transition-all"
          >
            Create your free account
          </Link>
        </div>
      </div>
    </section>
  );
}
