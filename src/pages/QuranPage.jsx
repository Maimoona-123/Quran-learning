import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookMarked, History, Loader2 } from 'lucide-react';
import { getSurahList } from '../services/quranApi';
import SurahCard from '../components/quran/SurahCard';
import SectionHeading from '../components/common/SectionHeading';
import { useQuranData } from '../context/QuranDataContext';

export default function QuranPage() {
  const [surahs, setSurahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const { lastRead, bookmarks } = useQuranData();

  useEffect(() => {
    getSurahList().then((data) => {
      setSurahs(data);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    let list = surahs;
    if (filter !== 'all') {
      list = list.filter((s) => s.revelationType.toLowerCase() === filter);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (s) =>
          s.englishName.toLowerCase().includes(q) ||
          s.englishNameTranslation.toLowerCase().includes(q) ||
          String(s.number).includes(q)
      );
    }
    return list;
  }, [surahs, query, filter]);

  return (
    <section className="relative py-14 md:py-20">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="The Noble Qur'an"
          arabicEyebrow="القرآن الكريم"
          title="Read, listen, and reflect"
          subtitle="All 114 Surahs with Arabic text, Urdu &amp; English translation, and verse-by-verse audio recitation."
        />

        {(lastRead || bookmarks.length > 0) && (
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {lastRead && (
              <Link
                to={`/quran/${lastRead.surahNumber}#ayah-${lastRead.ayahNumber}`}
                className="flex items-center gap-4 p-5 rounded-2xl bg-onyx text-cream hover:bg-onyx-deep transition-colors shadow-md"
              >
                <History className="w-6 h-6 text-gold-soft shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-gold-soft/90 font-semibold">Continue Reading</p>
                  <p className="font-display text-lg">{lastRead.surahName}, Ayah {lastRead.ayahNumber}</p>
                </div>
              </Link>
            )}
            <Link
              to="/dashboard"
              className="flex items-center gap-4 p-5 rounded-2xl bg-surface/70 border border-beige/70 hover:border-gold-deep/50 transition-colors"
            >
              <BookMarked className="w-6 h-6 text-gold-deep shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-widest text-brown/50 font-semibold">Saved Ayahs</p>
                <p className="font-display text-lg text-brown-deep">{bookmarks.length} bookmarked</p>
              </div>
            </Link>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-8 sticky top-[73px] z-30 bg-cream/90 backdrop-blur py-3 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brown/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Surah name or number..."
              className="w-full pl-11 pr-4 py-3 rounded-full border border-beige-dark/50 bg-surface/70 focus:bg-surface outline-none text-brown placeholder:text-brown/40 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            {[
              ['all', 'All'],
              ['meccan', 'Meccan'],
              ['medinan', 'Medinan'],
            ].map(([val, label]) => (
              <button
                key={val}
                onClick={() => setFilter(val)}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                  filter === val
                    ? 'bg-onyx text-cream border-brown'
                    : 'border-beige-dark/50 text-brown/70 hover:bg-cream-deep'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24 text-brown/60 gap-2">
            <Loader2 className="w-5 h-5 animate-spin" /> Loading Surahs...
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center py-16 text-brown/60">No Surah matches &ldquo;{query}&rdquo;.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {filtered.map((s) => (
              <SurahCard key={s.number} surah={s} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
