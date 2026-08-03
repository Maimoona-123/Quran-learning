import SectionHeading from '../components/common/SectionHeading';
import ChatWindow from '../components/chatbot/ChatWindow';

const TOPICS = [
  'What are the pillars of Islam?',
  'Give me a dua for anxiety',
  'What is the ruling on missing a prayer?',
  'Tell me about the Hijrah',
];

export default function ChatbotPage() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-3xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Ask Anything"
          arabicEyebrow="اسأل عن الإسلام"
          title="Islamic Assistant"
          subtitle="Questions about Islam, Quran, Hadith, history, duas, manners, and basic Fiqh — answered with care."
        />
        <ChatWindow
          mode="chatbot"
          storageKey="nqa_chat_general"
          welcomeMessage="Assalamu Alaikum! I'm here to help with questions about Islam — Quran, Hadith, history, duas, manners, or basic Fiqh. What would you like to know? 🕌"
          suggestions={TOPICS}
        />
      </div>
    </section>
  );
}
