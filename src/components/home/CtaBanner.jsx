import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';
import CornerOrnament from '../common/CornerOrnament';

export default function CtaBanner() {
  return (
    <section className="py-20 md:py-28 px-4 md:px-8">
      <Reveal>
        <div className="relative max-w-5xl mx-auto rounded-[2.5rem] bg-gradient-to-br from-onyx to-onyx-deep text-cream text-center px-8 py-16 md:py-20 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 islamic-pattern-gold opacity-10" />
          <CornerOrnament className="absolute top-6 left-6 w-16 h-16" color="#DCC488" />
          <CornerOrnament className="absolute top-6 right-6 w-16 h-16" color="#DCC488" flip />
          <div className="relative">
            <p className="arabic-text text-2xl md:text-3xl text-gold-soft mb-4">وَقُلْ رَبِّ زِدْنِي عِلْمًا</p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold mb-4">
              Begin your journey with the Qur&rsquo;an today
            </h2>
            <p className="text-cream/70 max-w-xl mx-auto mb-9 leading-relaxed">
              &ldquo;My Lord, increase me in knowledge.&rdquo; &mdash; Surah Ta-Ha, 20:114. Create your free
              account to save bookmarks, track your progress, and set a daily reading goal.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/signup"
                className="px-8 py-3.5 rounded-full bg-gold-soft text-brown-deep font-semibold shadow-lg hover:bg-gold transition-all"
              >
                Create Free Account
              </Link>
              <Link
                to="/quran"
                className="px-8 py-3.5 rounded-full border-2 border-cream/30 text-cream font-semibold hover:bg-cream/10 transition-all"
              >
                Browse the Quran
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
