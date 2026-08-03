import { useState } from 'react';
import { Play, Pause, Bookmark, Share2, Check, Languages } from 'lucide-react';
import { useQuranData } from '../../context/QuranDataContext';
import TajweedText from './TajweedText';

export default function AyahCard({ ayah, surahName, playingNumber, onPlay, showUrdu, showEnglish, tajweedEnabled }) {
  const { toggleBookmark, isBookmarked } = useQuranData();
  const [copied, setCopied] = useState(false);
  const bookmarked = isBookmarked(ayah.number);
  const isPlaying = playingNumber === ayah.number;

  async function handleShare() {
    const text = `"${ayah.english}"\n\n${surahName}, Ayah ${ayah.numberInSurah}\n\n— shared from Noor Quran Academy`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* user cancelled share sheet — ignore */
    }
  }

  return (
    <div
      id={`ayah-${ayah.numberInSurah}`}
      className="group relative p-6 md:p-8 rounded-2xl bg-surface/60 border border-beige/60 hover:border-gold-deep/50 transition-colors scroll-mt-24"
    >
      <div className="flex items-center justify-between mb-5">
        <span className="w-9 h-9 rounded-full bg-cream-deep border border-beige-dark/40 flex items-center justify-center text-sm font-bold text-brown-deep font-display">
          {ayah.numberInSurah}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onPlay(ayah)}
            className="p-2.5 rounded-full text-brown/70 hover:bg-gold-soft/20 hover:text-gold-deep transition-colors"
            aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => toggleBookmark(ayah)}
            className={`p-2.5 rounded-full transition-colors ${bookmarked ? 'text-gold-deep bg-gold-soft/20' : 'text-brown/70 hover:bg-gold-soft/20 hover:text-gold-deep'}`}
            aria-label="Bookmark ayah"
          >
            <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={handleShare}
            className="p-2.5 rounded-full text-brown/70 hover:bg-gold-soft/20 hover:text-gold-deep transition-colors"
            aria-label="Share ayah"
          >
            {copied ? <Check className="w-4 h-4 text-green-700" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <p className="arabic-text text-2xl md:text-3xl text-brown-deep text-right mb-5">
        <TajweedText text={ayah.arabic} enabled={tajweedEnabled} />
      </p>

      {showEnglish && <p className="text-brown/85 leading-relaxed mb-2">{ayah.english}</p>}
      {showUrdu && (
        <p dir="rtl" className="font-arabic-ui text-lg text-brown/80 leading-loose text-right">
          {ayah.urdu}
        </p>
      )}
      {!showEnglish && !showUrdu && (
        <p className="text-xs text-brown/40 flex items-center gap-1.5">
          <Languages className="w-3.5 h-3.5" /> Enable a translation from the controls above
        </p>
      )}
    </div>
  );
}
