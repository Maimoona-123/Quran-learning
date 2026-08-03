import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Loader2, BookOpenText } from 'lucide-react';
import { searchQuran } from '../services/quranApi';
import SectionHeading from '../components/common/SectionHeading';

export default function QuranSearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    const matches = await searchQuran(query.trim());
    setResults(matches);
    setLoading(false);
  }

  return (
    <section className="relative py-10 md:py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Search the Qur'an"
          arabicEyebrow="البحث في القرآن"
          title="Verse Search"
          subtitle="Search the entire Qur'an (English translation) for a word, phrase, or theme."
          align="left"
        />

        <form onSubmit={handleSearch} className="relative max-w-xl mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brown/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a word or theme, e.g. 'patience', 'mercy', 'forgiveness'..."
            className="w-full pl-11 pr-28 py-3.5 rounded-full border border-beige-dark/50 bg-surface outline-none text-brown placeholder:text-brown/40"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 px-5 rounded-full bg-onyx text-cream text-sm font-semibold hover:bg-onyx-deep transition-colors"
          >
            Search
          </button>
        </form>

        {loading ? (
          <div className="flex items-center justify-center py-16 text-brown/60 gap-2">
            <Loader2 className="w-5 h-5 animate-spin" /> Searching the Qur&rsquo;an...
          </div>
        ) : searched && (!results || results.length === 0) ? (
          <p className="text-center py-16 text-brown/60">No verses matched &ldquo;{query}&rdquo;. Try a different word.</p>
        ) : results && results.length > 0 ? (
          <>
            <p className="text-sm text-brown/50 mb-5">{results.length} verse(s) found</p>
            <div className="space-y-4">
              {results.map((r) => (
                <Link
                  key={r.number}
                  to={`/quran/${r.surah.number}#ayah-${r.numberInSurah}`}
                  className="block p-6 rounded-2xl bg-surface/70 border border-beige/70 hover:border-gold-deep/50 hover:shadow-lg hover:shadow-brown/5 transition-all"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpenText className="w-4 h-4 text-gold-deep" />
                    <span className="text-sm font-semibold text-brown-deep">
                      {r.surah.englishName} {r.surah.number}:{r.numberInSurah}
                    </span>
                  </div>
                  <p className="text-brown/75 leading-relaxed">{r.text}</p>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p className="text-center py-16 text-brown/40">Try searching for a theme like &ldquo;patience&rdquo; or &ldquo;gratitude&rdquo;.</p>
        )}
      </div>
    </section>
  );
}
