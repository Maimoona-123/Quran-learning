import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, BookMarked, Search } from 'lucide-react';
import { getSurahList } from '../services/quranApi';
import { useQuranData } from '../context/QuranDataContext';
import SectionHeading from '../components/common/SectionHeading';

const STATUS_OPTIONS = [
  { value: 'not-started', label: 'Not started', className: 'text-brown/50 border-beige-dark/50' },
  { value: 'in-progress', label: 'In progress', className: 'text-gold-deep border-gold-deep/60 bg-gold-soft/15' },
  { value: 'memorized', label: 'Memorized', className: 'text-green-700 border-green-700/50 bg-green-50 dark:bg-green-950/20' },
];

export default function HifzPage() {
  const [surahs, setSurahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const { hifz, setHifzStatus } = useQuranData();

  useEffect(() => {
    getSurahList().then((data) => {
      setSurahs(data);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return surahs;
    const q = query.toLowerCase();
    return surahs.filter((s) => s.englishName.toLowerCase().includes(q) || String(s.number).includes(q));
  }, [surahs, query]);

  const memorizedCount = Object.values(hifz).filter((h) => h.status === 'memorized').length;
  const inProgressCount = Object.values(hifz).filter((h) => h.status === 'in-progress').length;

  return (
    <section className="relative py-10 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Hifz Tracker"
          arabicEyebrow="تتبع الحفظ"
          title="Your memorization journey"
          subtitle="Mark each Surah's memorization status and watch your progress build, one Surah at a time."
          align="left"
        />

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <StatCard label="Memorized" value={memorizedCount} accent="text-green-700" />
          <StatCard label="In progress" value={inProgressCount} accent="text-gold-deep" />
          <StatCard label="Total Surahs" value="114" accent="text-brown-deep" />
        </div>

        <div className="relative max-w-md mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brown/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Surah..."
            className="w-full pl-11 pr-4 py-3 rounded-full border border-beige-dark/50 bg-surface focus:bg-surface outline-none text-brown placeholder:text-brown/40"
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24 text-brown/60 gap-2">
            <Loader2 className="w-5 h-5 animate-spin" /> Loading Surahs...
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((s) => {
              const entry = hifz[s.number];
              const status = entry?.status || 'not-started';
              return (
                <div key={s.number} className="p-5 rounded-2xl bg-surface/70 border border-beige/70 flex items-center gap-4">
                  <Link
                    to={`/quran/${s.number}`}
                    className="w-11 h-11 rounded-xl bg-cream-deep border border-beige-dark/40 flex items-center justify-center font-display font-bold text-brown-deep shrink-0"
                  >
                    {s.number}
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/quran/${s.number}`} className="font-display font-semibold text-brown-deep hover:text-gold-deep transition-colors">
                      {s.englishName}
                    </Link>
                    <p className="text-xs text-brown/50">{s.numberOfAyahs} Ayahs</p>
                  </div>
                  <select
                    value={status}
                    onChange={(e) => setHifzStatus(s.number, s.englishName, e.target.value)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border outline-none shrink-0 bg-transparent ${STATUS_OPTIONS.find((o) => o.value === status)?.className}`}
                  >
                    {STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <div className="flex items-center gap-4 p-6 rounded-2xl bg-surface/70 border border-beige/70">
      <span className="w-12 h-12 rounded-xl bg-cream-deep flex items-center justify-center shrink-0">
        <BookMarked className={`w-6 h-6 ${accent}`} />
      </span>
      <div>
        <p className="text-2xl font-display font-bold text-brown-deep">{value}</p>
        <p className="text-xs uppercase tracking-wide text-brown/50 mt-0.5">{label}</p>
      </div>
    </div>
  );
}
