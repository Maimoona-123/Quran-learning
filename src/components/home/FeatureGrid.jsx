import { Link } from 'react-router-dom';
import { BookOpenText, ScrollText, Newspaper, Bot, ArrowUpRight } from 'lucide-react';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

const FEATURES = [
  {
    icon: BookOpenText,
    title: 'Quran Learning',
    desc: 'Read all 114 Surahs in Arabic with Urdu &amp; English translation, verse-by-verse audio, and bookmarking.',
    to: '/quran',
    cta: 'Open the Mushaf',
  },
  {
    icon: ScrollText,
    title: 'Hadith Collection',
    desc: 'Search and explore Sahih al-Bukhari, Sahih Muslim, and four more of the six major collections.',
    to: '/hadith',
    cta: 'Browse Hadith',
  },
  {
    icon: Newspaper,
    title: 'Islamic Articles',
    desc: 'Duas, Salah &amp; Ramadan guides, Prophets&rsquo; stories, and history &mdash; written for everyday learning.',
    to: '/knowledge',
    cta: 'Explore Knowledge',
  },
  {
    icon: Bot,
    title: 'AI Quran Assistant',
    desc: 'Get Tajweed help, verse explanations, and a personalised daily lesson plan from your AI teacher.',
    to: '/ai-assistant',
    cta: 'Meet your teacher',
  },
];

export default function FeatureGrid() {
  return (
    <section className="relative py-20 md:py-28 bg-cream-deep/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Everything in one place"
          arabicEyebrow="كل شيء في مكان واحد"
          title="A complete path for learning"
          subtitle="From your first Arabic letter to daily reflection on the Qur'an, Noor Quran Academy grows with you."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc, to, cta }, i) => (
            <Reveal key={title} delay={i * 100}>
              <Link
                to={to}
                className="group relative flex flex-col h-full p-7 rounded-2xl bg-surface/70 border border-beige/70 hover:border-gold-deep/60 hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-brown/10"
              >
                <span className="w-12 h-12 rounded-xl bg-onyx/95 flex items-center justify-center mb-5 group-hover:bg-gold-deep transition-colors">
                  <Icon className="w-6 h-6 text-gold-soft group-hover:text-brown-deep transition-colors" strokeWidth={1.6} />
                </span>
                <h3 className="font-display text-xl font-semibold text-brown-deep mb-2">{title}</h3>
                <p className="text-sm text-brown/65 leading-relaxed flex-1" dangerouslySetInnerHTML={{ __html: desc }} />
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold-deep group-hover:gap-2 transition-all">
                  {cta} <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
