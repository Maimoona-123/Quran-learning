import { Heart, Target, Sparkles } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import CornerOrnament from '../components/common/CornerOrnament';
import Reveal from '../components/common/Reveal';

const VALUES = [
  {
    icon: Heart,
    title: 'Rooted in sincerity',
    desc: "Every feature is built to bring you closer to the Qur'an and Sunnah — not to distract from them.",
  },
  {
    icon: Target,
    title: 'Beginner-friendly, always',
    desc: 'Whether you are reading your first Surah or memorizing your tenth, the experience meets you where you are.',
  },
  {
    icon: Sparkles,
    title: 'Guided, not gimmicky',
    desc: 'AI is here to support your learning — for rulings and deeper Fiqh questions, we always point you to a qualified teacher.',
  },
];

export default function AboutPage() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Our Story"
          arabicEyebrow="من نحن"
          title="Why Noor Quran Academy exists"
        />

        <Reveal>
          <div className="relative rounded-3xl bg-onyx text-cream p-8 md:p-12 mb-14 overflow-hidden shadow-xl">
            <div className="absolute inset-0 islamic-pattern-gold opacity-10" />
            <CornerOrnament className="absolute top-5 left-5 w-12 h-12" color="#DCC488" />
            <CornerOrnament className="absolute top-5 right-5 w-12 h-12" color="#DCC488" flip />
            <p className="relative arabic-text text-2xl md:text-3xl text-gold-soft text-center mb-5">
              وَقُلْ رَبِّ زِدْنِي عِلْمًا
            </p>
            <p className="relative text-center text-cream/80 leading-relaxed max-w-xl mx-auto">
              &ldquo;My Lord, increase me in knowledge.&rdquo; This du&rsquo;a from Surah Ta-Ha shaped
              everything about how we built this platform — a quiet, uncluttered place to keep learning,
              one Ayah at a time.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="prose-none text-brown/75 leading-relaxed space-y-5 mb-16">
            <p>
              Noor Quran Academy started from a simple frustration: most Qur&rsquo;an apps felt either
              cluttered with ads, or too bare to actually help someone build a habit. We wanted something
              in between &mdash; calm enough to open every day, complete enough to replace a stack of
              separate apps for Qur&rsquo;an, Hadith, and daily Islamic learning.
            </p>
            <p>
              So we built a single home for reading the Qur&rsquo;an with proper Tajweed guidance,
              tracking your Hifz progress, exploring authentic Hadith, and asking an AI teacher the
              questions you might feel shy to ask elsewhere &mdash; all wrapped in a design that feels more
              like a quiet study room than another app fighting for your attention.
            </p>
            <p>
              We don&rsquo;t see this as a finished product. It grows the same way a student does &mdash;
              one lesson, one feature, one bit of feedback at a time.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {VALUES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="h-full p-6 rounded-2xl bg-surface/70 border border-beige/70 text-center">
                <span className="w-12 h-12 rounded-xl bg-gold-soft/20 border border-gold-deep/30 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-gold-deep" />
                </span>
                <h3 className="font-display text-lg font-semibold text-brown-deep mb-2">{title}</h3>
                <p className="text-sm text-brown/65 leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
