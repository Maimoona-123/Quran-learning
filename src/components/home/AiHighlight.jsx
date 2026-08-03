import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Reveal from '../common/Reveal';

const POINTS = [
  'Explains any verse in plain, beginner-friendly language',
  'Corrects Tajweed rules and pronunciation step by step',
  'Answers Quran, Hadith, Fiqh and history questions',
  'Suggests a new daily lesson tailored to your level',
];

export default function AiHighlight() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="relative rounded-3xl bg-onyx text-cream p-8 md:p-10 overflow-hidden shadow-2xl shadow-brown/20">
            <div className="absolute inset-0 islamic-pattern-gold opacity-10" />
            <div className="relative">
              <span className="inline-block px-3 py-1 rounded-full bg-gold-soft/15 border border-gold-soft/30 text-gold-soft text-xs font-semibold tracking-widest uppercase mb-6">
                Live Conversation
              </span>
              <div className="space-y-3">
                <div className="ml-auto max-w-[85%] bg-gold-soft/15 border border-gold-soft/20 rounded-2xl rounded-tr-sm px-4 py-3 text-sm">
                  What does &ldquo;Ayat al-Kursi&rdquo; mean, simply?
                </div>
                <div className="max-w-[90%] bg-cream/10 border border-cream/10 rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed text-cream/90">
                  It&rsquo;s Surah Al-Baqarah 2:255 &mdash; a powerful declaration of Allah&rsquo;s total
                  knowledge, power, and sole authority over the heavens and earth. Many recite it after each
                  prayer for protection. Want the word-by-word breakdown?
                </div>
                <div className="ml-auto max-w-[70%] bg-gold-soft/15 border border-gold-soft/20 rounded-2xl rounded-tr-sm px-4 py-3 text-sm">
                  Yes please 🌙
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="text-gold-deep text-xs font-semibold tracking-[0.25em] uppercase">Your Personal Guide</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-brown-deep mt-3 mb-5 leading-tight">
            An AI teacher that studies alongside you
          </h2>
          <p className="text-brown/70 text-lg leading-relaxed mb-7 max-w-lg">
            Ask anything, any time. Your AI Quran Teacher and Islamic Assistant are built to be patient,
            encouraging, and rooted in mainstream understanding &mdash; always pointing you to a qualified
            teacher for deeper rulings.
          </p>
          <ul className="space-y-3 mb-9">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-brown/80">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-gold-soft/25 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-gold-deep" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Link
            to="/ai-assistant"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-onyx text-cream font-semibold shadow-md hover:bg-onyx-deep hover:shadow-lg transition-all"
          >
            Talk to your AI teacher
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
