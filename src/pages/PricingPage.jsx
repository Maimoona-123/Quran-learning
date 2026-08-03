import { Link } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/common/Reveal';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Everything you need to start learning today.',
    features: [
      'Full Quran with Arabic, English & Urdu',
      'Audio recitation, bookmarks & sharing',
      'Hadith library across 6 collections',
      'Islamic Knowledge articles & guides',
      'Hifz tracker & quizzes',
      'AI Quran Teacher & Islamic Chatbot',
      'Prayer times, Qibla & Hijri calendar',
      'Achievements & leaderboard',
    ],
    cta: 'Get started free',
    highlighted: false,
  },
  {
    name: 'Premium',
    price: '$4.99',
    period: '/month',
    desc: 'For learners who want a dedicated human teacher alongside the app.',
    features: [
      'Everything in Free',
      '1-on-1 live Tajweed sessions',
      'Personalised Hifz revision plan',
      'Priority AI response times',
      'Downloadable certificates of progress',
      'Ad-free, always',
    ],
    cta: 'Coming soon',
    highlighted: true,
  },
];

export default function PricingPage() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Simple Pricing"
          arabicEyebrow="أسعار بسيطة"
          title="Learn for free. Upgrade if you want more."
          subtitle="The core learning experience is, and always will be, free."
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <div
                className={`relative h-full p-8 rounded-3xl border flex flex-col ${
                  plan.highlighted
                    ? 'bg-onyx text-cream border-onyx shadow-2xl scale-[1.02]'
                    : 'bg-surface/70 border-beige/70'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1 rounded-full bg-gold-soft text-brown-deep text-xs font-bold uppercase tracking-wide">
                    <Sparkles className="w-3.5 h-3.5" /> Most loved
                  </span>
                )}
                <h3 className={`font-display text-2xl font-semibold mb-1 ${plan.highlighted ? 'text-cream' : 'text-brown-deep'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? 'text-cream/60' : 'text-brown/55'}`}>{plan.desc}</p>
                <p className="mb-6">
                  <span className="font-display text-4xl font-bold">{plan.price}</span>
                  <span className={`text-sm ml-1 ${plan.highlighted ? 'text-cream/60' : 'text-brown/50'}`}>{plan.period}</span>
                </p>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlighted ? 'text-gold-soft' : 'text-gold-deep'}`} />
                      <span className={plan.highlighted ? 'text-cream/85' : 'text-brown/75'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={plan.highlighted ? '#' : '/signup'}
                  className={`text-center py-3 rounded-full font-semibold transition-colors ${
                    plan.highlighted
                      ? 'bg-gold-soft text-brown-deep hover:bg-gold cursor-default'
                      : 'bg-onyx text-cream hover:bg-onyx-deep'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
