import { GraduationCap, Sparkles } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import ChatWindow from '../components/chatbot/ChatWindow';
import { DAILY_LESSON_SUGGESTIONS } from '../services/aiService';

const SUGGESTIONS = [
  'Explain Ayat al-Kursi to me',
  'Help me with Tajweed basics',
  'Suggest a daily Quran lesson',
  'How do I pronounce the letter ض correctly?',
];

export default function AIAssistantPage() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Your Personal Teacher"
          arabicEyebrow="معلم القرآن الذكي"
          title="AI Quran Teacher"
          subtitle="Ask about Tajweed, verse meanings, or get a beginner-friendly lesson plan built around where you are today."
        />

        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          <ChatWindow
            mode="teacher"
            storageKey="nqa_chat_teacher"
            welcomeMessage="Assalamu Alaikum! I'm your AI Quran Teacher. Ask me to explain a verse, walk through a Tajweed rule, or suggest today's lesson — whatever helps you learn best. 🌙"
            suggestions={SUGGESTIONS}
          />

          <aside className="space-y-5">
            <div className="p-6 rounded-2xl bg-surface/70 border border-beige/70">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-gold-deep" />
                <h3 className="font-display font-semibold text-brown-deep">Suggested lessons</h3>
              </div>
              <ul className="space-y-3">
                {DAILY_LESSON_SUGGESTIONS.map((l) => (
                  <li key={l.title} className="text-sm">
                    <p className="font-semibold text-brown-deep">{l.title}</p>
                    <p className="text-xs text-brown/50 mt-0.5">{l.level} &middot; {l.focus}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-gold-soft/15 border border-gold-deep/30">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-gold-deep" />
                <h3 className="font-display font-semibold text-brown-deep">A gentle reminder</h3>
              </div>
              <p className="text-sm text-brown/70 leading-relaxed">
                This assistant offers educational guidance. For rulings on Fiqh matters specific to your
                situation, please consult a qualified local scholar.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
