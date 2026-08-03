import { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';

const FAQS = [
  {
    q: 'Is Noor Quran Academy free to use?',
    a: 'Yes — the core Quran reading, Hadith library, Islamic Knowledge, Hifz tracker, quizzes, and AI assistant are all free. See our Pricing page for optional premium add-ons.',
  },
  {
    q: 'Where does the Quran text and audio come from?',
    a: 'Arabic text (Uthmani script), translations, and audio recitation are sourced live from the AlQuran Cloud API, a widely-used public Quran data provider.',
  },
  {
    q: 'Is the AI assistant a substitute for a scholar?',
    a: 'No. It is designed for learning support — verse explanations, Tajweed help, and general questions. For Fiqh rulings specific to your situation, we always recommend consulting a qualified local scholar.',
  },
  {
    q: 'Can I use this on my phone?',
    a: 'Yes, the whole platform is fully responsive and works on mobile, tablet, and desktop browsers.',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="relative py-16 md:py-24">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          arabicEyebrow="تواصل معنا"
          title="We'd love to hear from you"
          subtitle="Questions, feedback, or partnership ideas — send us a message."
        />

        <div className="grid lg:grid-cols-2 gap-10 mb-20">
          <div className="p-8 rounded-3xl bg-surface/70 border border-beige/70">
            {sent ? (
              <div className="flex flex-col items-center justify-center text-center h-full py-10">
                <CheckCircle2 className="w-12 h-12 text-green-700 mb-4" />
                <h3 className="font-display text-xl font-semibold text-brown-deep mb-2">Message received</h3>
                <p className="text-sm text-brown/60 max-w-xs">
                  JazakAllah khair for reaching out — we'll get back to you soon, in sha Allah.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-beige-dark/50 bg-cream outline-none text-brown placeholder:text-brown/40"
                />
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-beige-dark/50 bg-cream outline-none text-brown placeholder:text-brown/40"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="How can we help?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-beige-dark/50 bg-cream outline-none text-brown placeholder:text-brown/40 resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-onyx text-cream font-semibold hover:bg-onyx-deep transition-colors"
                >
                  <Send className="w-4 h-4" /> Send message
                </button>
              </form>
            )}
          </div>

          <div className="space-y-5">
            <div className="p-6 rounded-2xl bg-surface/70 border border-beige/70 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-onyx flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-gold-soft" />
              </span>
              <div>
                <p className="font-display font-semibold text-brown-deep">Email us</p>
                <p className="text-sm text-brown/60 mt-1">hello@noorquranacademy.example</p>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-surface/70 border border-beige/70 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-onyx flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5 text-gold-soft" />
              </span>
              <div>
                <p className="font-display font-semibold text-brown-deep">Ask the assistant</p>
                <p className="text-sm text-brown/60 mt-1">
                  For quick Islamic questions, try our Islamic Chatbot anytime, day or night.
                </p>
              </div>
            </div>
          </div>
        </div>

        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="max-w-2xl mx-auto space-y-4">
          {FAQS.map((f) => (
            <details key={f.q} className="group p-5 rounded-2xl bg-surface/70 border border-beige/70">
              <summary className="cursor-pointer font-semibold text-brown-deep list-none flex items-center justify-between">
                {f.q}
                <span className="text-gold-deep group-open:rotate-45 transition-transform text-xl leading-none">+</span>
              </summary>
              <p className="text-sm text-brown/65 leading-relaxed mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
