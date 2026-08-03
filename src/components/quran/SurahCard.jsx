import { Link } from 'react-router-dom';

export default function SurahCard({ surah }) {
  return (
    <Link
      to={`/quran/${surah.number}`}
      className="group flex items-center gap-4 p-4 rounded-2xl bg-surface/70 border border-beige/70 hover:border-gold-deep/60 hover:shadow-lg hover:shadow-brown/5 hover:-translate-y-0.5 transition-all duration-200"
    >
      <span className="shrink-0 w-11 h-11 rounded-xl bg-cream-deep border border-beige-dark/40 flex items-center justify-center font-display font-bold text-brown-deep group-hover:bg-gold-soft/30 transition-colors">
        {surah.number}
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-display text-lg font-semibold text-brown-deep truncate">{surah.englishName}</p>
        <p className="text-xs text-brown/55 truncate">{surah.englishNameTranslation} &middot; {surah.numberOfAyahs} Ayahs &middot; {surah.revelationType}</p>
      </div>
      <span className="font-arabic text-xl text-brown-deep shrink-0">{surah.name}</span>
    </Link>
  );
}
