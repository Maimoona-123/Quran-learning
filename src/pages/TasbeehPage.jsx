import { useEffect, useState } from 'react';
import { RotateCcw, Plus, Minus } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';

const DHIKR_OPTIONS = [
  { label: 'SubhanAllah', arabic: 'سُبْحَانَ اللَّٰه' },
  { label: 'Alhamdulillah', arabic: 'الْحَمْدُ لِلَّٰه' },
  { label: 'Allahu Akbar', arabic: 'اللَّٰهُ أَكْبَر' },
  { label: 'La ilaha illallah', arabic: 'لَا إِلَٰهَ إِلَّا اللَّٰه' },
  { label: 'Astaghfirullah', arabic: 'أَسْتَغْفِرُ اللَّٰه' },
];

const TARGETS = [33, 99, 100, 1000];
const STORAGE_KEY = 'nqa_tasbeeh';

export default function TasbeehPage() {
  const [dhikrIndex, setDhikrIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [totalToday, setTotalToday] = useState(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const today = new Date().toISOString().slice(0, 10);
      if (saved?.date === today) setTotalToday(saved.total || 0);
    } catch {
      /* ignore */
    }
  }, []);

  function persistTotal(newTotal) {
    const today = new Date().toISOString().slice(0, 10);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: today, total: newTotal }));
    setTotalToday(newTotal);
  }

  function increment() {
    setCount((c) => {
      const next = c + 1;
      persistTotal(totalToday + 1);
      if (navigator.vibrate) navigator.vibrate(15);
      return next;
    });
  }

  function decrement() {
    setCount((c) => Math.max(0, c - 1));
  }

  function reset() {
    setCount(0);
  }

  const progressPct = Math.min(100, Math.round((count / target) * 100));
  const dhikr = DHIKR_OPTIONS[dhikrIndex];

  return (
    <section className="relative py-10 md:py-16">
      <div className="max-w-2xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Dhikr"
          arabicEyebrow="عداد التسبيح"
          title="Tasbeeh Counter"
          subtitle="Keep count of your dhikr — tap the circle, track your daily total."
          align="left"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {DHIKR_OPTIONS.map((d, i) => (
            <button
              key={d.label}
              onClick={() => {
                setDhikrIndex(i);
                setCount(0);
              }}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                dhikrIndex === i ? 'bg-onyx text-cream border-onyx' : 'border-beige-dark/50 text-brown/70 hover:bg-cream-deep'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <p className="arabic-text text-3xl text-brown-deep mb-8">{dhikr.arabic}</p>

          <button
            onClick={increment}
            className="relative w-56 h-56 rounded-full bg-onyx text-cream flex flex-col items-center justify-center shadow-xl hover:scale-[1.02] active:scale-95 transition-transform select-none"
            style={{
              background: `conic-gradient(#C6A45C ${progressPct}%, #4A2C20 ${progressPct}%)`,
            }}
          >
            <span className="w-[85%] h-[85%] rounded-full bg-onyx flex flex-col items-center justify-center">
              <span className="font-display text-6xl font-bold">{count}</span>
              <span className="text-xs text-cream/50 mt-1">of {target}</span>
            </span>
          </button>

          <div className="flex items-center gap-4 mt-8">
            <button
              onClick={decrement}
              className="w-11 h-11 rounded-full border border-beige-dark/50 flex items-center justify-center text-brown hover:bg-cream-deep transition-colors"
              aria-label="Decrease"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              onClick={reset}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-beige-dark/50 text-brown font-semibold hover:bg-cream-deep transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
            <button
              onClick={increment}
              className="w-11 h-11 rounded-full border border-beige-dark/50 flex items-center justify-center text-brown hover:bg-cream-deep transition-colors"
              aria-label="Increase"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex gap-2 mt-8">
            {TARGETS.map((t) => (
              <button
                key={t}
                onClick={() => setTarget(t)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  target === t ? 'bg-gold-soft/25 border-gold-deep text-brown-deep' : 'border-beige-dark/50 text-brown/60 hover:bg-cream-deep'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <p className="mt-10 text-sm text-brown/55">
            Total dhikr today: <span className="font-semibold text-brown-deep">{totalToday}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
