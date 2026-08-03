import { Star } from 'lucide-react';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

const TESTIMONIALS = [
  {
    name: 'Ayesha K.',
    role: 'Student, Karachi',
    quote:
      'The Hifz tracker keeps me honest about my revision, and the Tajweed color guide finally made Qalqalah click for me.',
  },
  {
    name: 'Bilal R.',
    role: 'Working professional',
    quote:
      'I use the AI Quran Teacher on my commute to ask about verses I just read. It feels like having a patient teacher on call.',
  },
  {
    name: 'Fatima S.',
    role: 'Parent of two',
    quote:
      "The daily reading goal and streak keep our family motivated. My kids love the quizzes — it doesn't feel like homework.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-20 md:py-28 bg-cream-deep/50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Loved by learners"
          arabicEyebrow="قالوا عنا"
          title="What our students say"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <div className="h-full p-7 rounded-2xl bg-surface/70 border border-beige/70">
                <div className="flex gap-1 mb-4 text-gold-deep">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4" fill="currentColor" />
                  ))}
                </div>
                <p className="text-brown/75 leading-relaxed italic mb-6">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-display font-semibold text-brown-deep">{t.name}</p>
                <p className="text-xs text-brown/50">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
