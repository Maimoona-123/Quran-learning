import { useEffect, useRef, useState } from 'react';
import { Send, Trash2, Bot, User as UserIcon, X } from 'lucide-react';
import { sendMessage } from '../../services/aiService';

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-gold-deep/70 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

export default function ChatWindow({ mode, welcomeMessage, suggestions = [], storageKey, heightClass = 'h-[70vh] max-h-[720px]', onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved?.length) {
        setMessages(saved);
        return;
      }
    } catch {
      /* ignore */
    }
    setMessages([{ role: 'assistant', content: welcomeMessage }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  useEffect(() => {
    if (messages.length) localStorage.setItem(storageKey, JSON.stringify(messages));
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, storageKey]);

  async function handleSend(text) {
    const content = (text ?? input).trim();
    if (!content || typing) return;
    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    setTyping(true);
    const reply = await sendMessage(next, mode);
    setTyping(false);
    setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
  }

  function clearChat() {
    setMessages([{ role: 'assistant', content: welcomeMessage }]);
    localStorage.removeItem(storageKey);
  }

  return (
    <div className={`flex flex-col ${heightClass} rounded-3xl bg-surface/70 border border-beige/70 shadow-xl overflow-hidden`}>
      <div className="flex items-center justify-between px-6 py-4 border-b border-beige/60 bg-cream-deep/60">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-onyx flex items-center justify-center">
            <Bot className="w-4.5 h-4.5 text-gold-soft" />
          </span>
          <div>
            <p className="font-display font-semibold text-brown-deep leading-none">
              {mode === 'teacher' ? 'AI Quran Teacher' : 'Islamic Assistant'}
            </p>
            <p className="text-xs text-brown/50 mt-1">Always here to help you learn</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={clearChat}
            className="flex items-center gap-1.5 text-xs font-semibold text-brown/50 hover:text-brown-deep px-3 py-1.5 rounded-full hover:bg-cream-deep transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear chat
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-brown/50 hover:text-brown-deep hover:bg-cream-deep transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-end gap-2 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  m.role === 'user' ? 'bg-gold-soft/40 text-brown-deep' : 'bg-onyx text-gold-soft'
                }`}
              >
                {m.role === 'user' ? <UserIcon className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </span>
              <div
                className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-onyx text-cream rounded-br-sm'
                    : 'bg-cream-deep text-brown/90 rounded-bl-sm'
                }`}
              >
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="flex items-end gap-2">
              <span className="w-7 h-7 rounded-full bg-onyx text-gold-soft flex items-center justify-center shrink-0">
                <Bot className="w-3.5 h-3.5" />
              </span>
              <div className="bg-cream-deep rounded-2xl rounded-bl-sm">
                <TypingDots />
              </div>
            </div>
          </div>
        )}
      </div>

      {suggestions.length > 0 && messages.length < 2 && (
        <div className="px-4 md:px-6 pb-3 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => handleSend(s)}
              className="text-xs px-3 py-1.5 rounded-full border border-beige-dark/50 text-brown/70 hover:bg-gold-soft/15 hover:border-gold-deep/50 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2 p-4 border-t border-beige/60 bg-cream-deep/40"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="flex-1 px-4 py-3 rounded-full border border-beige-dark/50 bg-surface focus:bg-surface outline-none text-sm text-brown placeholder:text-brown/40"
        />
        <button
          type="submit"
          disabled={typing || !input.trim()}
          className="w-11 h-11 rounded-full bg-onyx text-cream flex items-center justify-center hover:bg-onyx-deep disabled:opacity-40 transition-colors shrink-0"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
