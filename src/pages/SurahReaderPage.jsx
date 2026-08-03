import { useEffect, useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Loader2, PlayCircle, StopCircle } from 'lucide-react';
import { getSurahDetail, surahAudioFullUrl } from '../services/quranApi';
import AyahCard from '../components/quran/AyahCard';
import { useQuranData } from '../context/QuranDataContext';

export default function SurahReaderPage() {
  const { number } = useParams();
  const navigate = useNavigate();
  const surahNumber = Number(number);
  const [surah, setSurah] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEnglish, setShowEnglish] = useState(true);
  const [showUrdu, setShowUrdu] = useState(true);
  const [tajweedEnabled, setTajweedEnabled] = useState(false);
  const [playingNumber, setPlayingNumber] = useState(null);
  const [fullAudioPlaying, setFullAudioPlaying] = useState(false);
  const audioRef = useRef(null);
  const { updateLastRead, logReading } = useQuranData();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getSurahDetail(surahNumber).then((data) => {
      if (!cancelled) {
        setSurah(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
      audioRef.current?.pause();
    };
  }, [surahNumber]);

  useEffect(() => {
    if (surah) {
      updateLastRead({ surahNumber: surah.number, surahName: surah.englishName, ayahNumber: 1 });
      logReading(surah.englishName, surah.numberOfAyahs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [surah?.number]);

  function handlePlayAyah(ayah) {
    if (playingNumber === ayah.number) {
      audioRef.current?.pause();
      setPlayingNumber(null);
      return;
    }
    if (!audioRef.current) return;
    audioRef.current.src = ayah.audio;
    audioRef.current.play();
    setPlayingNumber(ayah.number);
    setFullAudioPlaying(false);
    updateLastRead({ surahNumber: surah.number, surahName: surah.englishName, ayahNumber: ayah.numberInSurah });
  }

  function toggleFullAudio() {
    if (!audioRef.current) return;
    if (fullAudioPlaying) {
      audioRef.current.pause();
      setFullAudioPlaying(false);
      return;
    }
    audioRef.current.src = surahAudioFullUrl(surahNumber);
    audioRef.current.play();
    setFullAudioPlaying(true);
    setPlayingNumber(null);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32 text-brown/60 gap-2">
        <Loader2 className="w-5 h-5 animate-spin" /> Loading Surah...
      </div>
    );
  }

  if (!surah) return null;

  return (
    <section className="py-10 md:py-16">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <button onClick={() => navigate('/quran')} className="flex items-center gap-1.5 text-sm font-semibold text-brown/60 hover:text-brown-deep mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Surah list
        </button>

        <div className="relative rounded-3xl bg-onyx text-cream p-8 md:p-10 mb-8 overflow-hidden shadow-xl">
          <div className="absolute inset-0 islamic-pattern-gold opacity-10" />
          <div className="relative text-center">
            <p className="font-arabic text-4xl md:text-5xl text-gold-soft mb-3">{surah.name}</p>
            <h1 className="font-display text-2xl md:text-3xl font-semibold">{surah.englishName}</h1>
            <p className="text-cream/70 text-sm mt-1">{surah.englishNameTranslation} &middot; {surah.numberOfAyahs} Ayahs &middot; {surah.revelationType}</p>
            <button
              onClick={toggleFullAudio}
              className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 rounded-full bg-gold-soft text-brown-deep font-semibold hover:bg-gold transition-colors"
            >
              {fullAudioPlaying ? <StopCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
              {fullAudioPlaying ? 'Stop full recitation' : 'Play full Surah'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8 text-sm">
          <button
            onClick={() => setShowEnglish((v) => !v)}
            className={`px-4 py-2 rounded-full border font-semibold transition-colors ${showEnglish ? 'bg-onyx text-cream border-onyx' : 'border-beige-dark/50 text-brown/70'}`}
          >
            English
          </button>
          <button
            onClick={() => setShowUrdu((v) => !v)}
            className={`px-4 py-2 rounded-full border font-semibold transition-colors ${showUrdu ? 'bg-onyx text-cream border-onyx' : 'border-beige-dark/50 text-brown/70'}`}
          >
            اردو Urdu
          </button>
          <button
            onClick={() => setTajweedEnabled((v) => !v)}
            className={`px-4 py-2 rounded-full border font-semibold transition-colors ${tajweedEnabled ? 'bg-green-700 text-cream border-green-700' : 'border-beige-dark/50 text-brown/70'}`}
            title="Simplified Tajweed color guide (educational approximation)"
          >
            🎨 Tajweed Colors
          </button>
        </div>

        {tajweedEnabled && (
          <div className="flex flex-wrap justify-center gap-4 mb-6 text-xs text-brown/60">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full tajweed-ghunnah bg-current" /> Ghunnah</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full tajweed-qalqalah bg-current" /> Qalqalah</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full tajweed-madd bg-current" /> Madd</span>
          </div>
        )}

        <div className="space-y-5">
          {surah.ayahs.map((ayah) => (
            <AyahCard
              key={ayah.number}
              ayah={ayah}
              surahName={surah.englishName}
              playingNumber={playingNumber}
              onPlay={handlePlayAyah}
              showEnglish={showEnglish}
              showUrdu={showUrdu}
              tajweedEnabled={tajweedEnabled}
            />
          ))}
        </div>

        <div className="flex justify-between mt-10">
          <Link
            to={surahNumber > 1 ? `/quran/${surahNumber - 1}` : '#'}
            className={`flex items-center gap-1.5 text-sm font-semibold ${surahNumber > 1 ? 'text-brown hover:text-brown-deep' : 'text-brown/30 pointer-events-none'}`}
          >
            <ChevronLeft className="w-4 h-4" /> Previous Surah
          </Link>
          <Link
            to={surahNumber < 114 ? `/quran/${surahNumber + 1}` : '#'}
            className={`flex items-center gap-1.5 text-sm font-semibold ${surahNumber < 114 ? 'text-brown hover:text-brown-deep' : 'text-brown/30 pointer-events-none'}`}
          >
            Next Surah <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <audio
          ref={audioRef}
          onEnded={() => {
            setPlayingNumber(null);
            setFullAudioPlaying(false);
          }}
          className="hidden"
        />
      </div>
    </section>
  );
}
