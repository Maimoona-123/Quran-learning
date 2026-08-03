import { useMemo, useState } from 'react';
import { Search, X, BookOpen } from 'lucide-react';
import { HADITH_COLLECTIONS, HADITHS, searchHadiths } from '../data/hadithData';
import SectionHeading from '../components/common/SectionHeading';

export default function HadithPage() {
  const [activeCollection, setActiveCollection] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const results = useMemo(() => {
    let list = query.trim() ? searchHadiths(query) : HADITHS;
    if (activeCollection !== 'all') list = list.filter((h) => h.collection === activeCollection);
    return list;
  }, [query, activeCollection]);

  return (
    <section className="relative py-14 md:py-20">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Kutub al-Sittah"
          arabicEyebrow="كتب الحديث"
          title="Hadith Library"
          subtitle="Explore narrations from the six major collections, searchable by topic, narrator, or reference."
        />

        <div className="relative max-w-xl mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brown/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Hadith by topic, narrator, or keyword..."
            className="w-full pl-11 pr-4 py-3 rounded-full border border-beige-dark/50 bg-surface/70 focus:bg-surface outline-none text-brown placeholder:text-brown/40"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveCollection('all')}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              activeCollection === 'all' ? 'bg-onyx text-cream border-brown' : 'border-beige-dark/50 text-brown/70 hover:bg-cream-deep'
            }`}
          >
            All Collections
          </button>
          {HADITH_COLLECTIONS.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCollection(c.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                activeCollection === c.id ? 'bg-onyx text-cream border-brown' : 'border-beige-dark/50 text-brown/70 hover:bg-cream-deep'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {results.length === 0 ? (
          <p className="text-center py-16 text-brown/60">No Hadith matches your search.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {results.map((h) => {
              const collection = HADITH_COLLECTIONS.find((c) => c.id === h.collection);
              return (
                <button
                  key={h.id}
                  onClick={() => setSelected(h)}
                  className="text-left p-6 rounded-2xl bg-surface/70 border border-beige/70 hover:border-gold-deep/50 hover:shadow-lg hover:shadow-brown/5 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gold-deep">{collection?.name}</span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-cream-deep text-brown/60">{h.category}</span>
                  </div>
                  <p className="arabic-text text-lg text-brown-deep text-right mb-3 line-clamp-2">{h.arabic}</p>
                  <p className="text-sm text-brown/75 leading-relaxed line-clamp-3">{h.english}</p>
                  <p className="text-xs text-brown/45 mt-3">{h.reference}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-onyx-deep/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative bg-cream max-w-xl w-full rounded-3xl p-8 md:p-10 shadow-2xl border border-beige-dark/40 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-brown/50 hover:bg-cream-deep hover:text-brown transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gold-deep mb-5">
              <BookOpen className="w-4 h-4" /> {HADITH_COLLECTIONS.find((c) => c.id === selected.collection)?.name}
            </span>
            <p className="arabic-text text-2xl text-brown-deep text-right mb-6">{selected.arabic}</p>
            <p className="text-brown/85 leading-relaxed mb-6">{selected.english}</p>
            <div className="h-px bg-beige-dark/40 mb-5" />
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-brown/45 uppercase text-xs tracking-wide mb-1">Narrated by</dt>
                <dd className="text-brown-deep font-semibold">{selected.narrator}</dd>
              </div>
              <div>
                <dt className="text-brown/45 uppercase text-xs tracking-wide mb-1">Reference</dt>
                <dd className="text-brown-deep font-semibold">{selected.reference}</dd>
              </div>
              <div>
                <dt className="text-brown/45 uppercase text-xs tracking-wide mb-1">Topic</dt>
                <dd className="text-brown-deep font-semibold">{selected.category}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}
