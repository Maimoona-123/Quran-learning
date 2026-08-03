import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import ChatWindow from './ChatWindow';

export default function FloatingChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-[60]">
      {open && (
        <div className="absolute bottom-[calc(100%+16px)] right-0 w-[92vw] max-w-[380px] animate-[fadeIn_0.2s_ease]">
          <ChatWindow
            mode="chatbot"
            storageKey="nqa_chat_widget"
            heightClass="h-[520px]"
            welcomeMessage="Assalamu Alaikum! Ask me anything about Islam, the Qur'an, Hadith, or daily practice — I'm here to help. 🕌"
            suggestions={['What are the pillars of Islam?', 'Give me a dua for anxiety', 'Tell me about the Hijrah']}
            onClose={() => setOpen(false)}
          />
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="relative w-16 h-16 rounded-full bg-onyx text-cream shadow-2xl shadow-brown/30 flex items-center justify-center hover:bg-onyx-deep hover:scale-105 active:scale-95 transition-all"
        aria-label={open ? 'Close Islamic Assistant chat' : 'Open Islamic Assistant chat'}
      >
        {!open && <span className="absolute inset-0 rounded-full bg-gold-soft/40 animate-ping" />}
        {open ? <X className="w-6 h-6 relative" /> : <MessageCircle className="w-6 h-6 text-gold-soft relative" />}
      </button>
    </div>
  );
}
