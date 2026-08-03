import { Link } from 'react-router-dom';
import { BookOpenText, Sparkles, PlayCircle } from 'lucide-react';
import CornerOrnament from '../common/CornerOrnament';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-14 pb-24 md:pt-20 md:pb-32">
      <div className="absolute inset-0 islamic-pattern opacity-[0.05]" />
      <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-gold-soft/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 w-[380px] h-[380px] rounded-full bg-beige/40 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold-soft/10 text-gold-deep text-xs font-semibold tracking-widest uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Guided by AI, Rooted in Tradition
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-brown-deep leading-[1.08] mb-6">
            Learn Qur&rsquo;an &amp; Islamic Knowledge with{' '}
            <span className="text-gradient-gold">AI Guidance</span>
          </h1>
          <p className="text-brown/75 text-lg leading-relaxed max-w-xl mb-9">
            Noor Quran Academy brings together authentic Qur&rsquo;an recitation, translation, Hadith, and a
            gentle AI teacher &mdash; so you can study Tajweed, reflect on meanings, and grow closer to your
            faith at your own pace, anywhere.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/quran"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-onyx text-cream font-semibold shadow-lg shadow-brown/20 hover:bg-onyx-deep hover:shadow-xl transition-all"
            >
              <BookOpenText className="w-5 h-5" />
              Start Learning Quran
            </Link>
            <Link
              to="/ai-assistant"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-gold-deep/50 text-brown-deep font-semibold hover:bg-gold-soft/15 hover:border-gold-deep transition-all"
            >
              <PlayCircle className="w-5 h-5 text-gold-deep" />
              Ask Islamic AI Assistant
            </Link>
          </div>

          <div className="flex flex-wrap gap-8 mt-12">
            {[
              ['114', 'Surahs, fully recited'],
              ['6', 'Major Hadith collections'],
              ['24/7', 'AI learning guidance'],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="font-display text-3xl font-bold text-brown-deep">{num}</p>
                <p className="text-xs uppercase tracking-wide text-brown/55 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-[2rem] border border-beige-dark/50 bg-gradient-to-br from-white/70 to-cream-deep/70 backdrop-blur p-8 md:p-10 shadow-[0_30px_60px_-20px_rgba(74,44,32,0.25)]">
            <CornerOrnament className="absolute -top-1 -left-1 w-14 h-14" />
            <CornerOrnament className="absolute -top-1 -right-1 w-14 h-14" flip />
            <CornerOrnament className="absolute -bottom-1 -left-1 w-14 h-14 rotate-[-90deg]" />
            <CornerOrnament className="absolute -bottom-1 -right-1 w-14 h-14 rotate-[180deg]" />

            <p className="text-xs uppercase tracking-[0.25em] text-gold-deep font-semibold text-center mb-6">Today&rsquo;s Reflection</p>
            <p className="arabic-text text-3xl md:text-4xl text-brown-deep text-center mb-5">
              وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ
            </p>
            <p className="text-center text-brown/75 italic leading-relaxed">
              &ldquo;And [it is] a Qur&rsquo;an which We have separated [by revelation] that you might recite it
              to the people over an extended period.&rdquo;
            </p>
            <p className="text-center text-sm text-gold-deep font-semibold mt-3">Surah Al-Isra, 17:106</p>

            <div className="h-px bg-beige-dark/40 my-7" />

            <div className="flex items-center justify-between text-sm">
              <span className="text-brown/60">Continue where you left off</span>
              <Link to="/quran" className="font-semibold text-gold-deep hover:text-brown-deep transition-colors">
                Resume &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
