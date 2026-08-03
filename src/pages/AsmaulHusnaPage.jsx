import { useEffect, useMemo, useState } from 'react';
import { Search, Volume2, VolumeX, Info } from 'lucide-react';
import { ASMA_UL_HUSNA } from '../data/asmaulHusna';
import SectionHeading from '../components/common/SectionHeading';
import { speakArabic, stopSpeaking, isSpeechSupported, hasArabicVoice } from '../utils/speech';

export default function AsmaulHusnaPage() {
  const [query, setQuery] = useState('');
  const [playingName, setPlayingName] = useState(null);
  const [voiceReady, setVoiceReady] = useState(hasArabicVoice());
  const speechSupported = isSpeechSupported();

  useEffect(() => {
    // Voices often load asynchronously after the page first renders, so
    // re-check a moment later in case none were available yet.
    const t = setTimeout(() => setVoiceReady(hasArabicVoice()), 600);
    return () => {
      clearTimeout(t);
      stopSpeaking();
    };
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return ASMA_UL_HUSNA;
    const q = query.toLowerCase();
    return ASMA_UL_HUSNA.filter((n) => n.name.toLowerCase().includes(q) || n.meaning.toLowerCase().includes(q));
  }, [query]);

  function handlePlay(n) {
    if (playingName === n.name) {
      stopSpeaking();
      setPlayingName(null);
      return;
    }
    const started = speakArabic(n.arabic, {
      onStart: () => setPlayingName(n.name),
      onEnd: () => setPlayingName(null),
    });
    if (!started) setPlayingName(null);
  }

  return (
    <section className="relative py-10 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="99 Beautiful Names"
          arabicEyebrow="أسماء الله الحسنى"
          title="Asma-ul-Husna"
          subtitle="The 99 Names of Allah, with their meaning — tap any name to hear it pronounced."
          align="left"
        />

        {speechSupported && !voiceReady && (
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-gold-soft/15 border border-gold-deep/30 mb-8 text-sm text-brown/70">
            <Info className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-brown-deep mb-1">No Arabic voice found on this device</p>
              <p>
                Pronunciation uses your browser/OS's built-in text-to-speech voices, and this device doesn't
                have an Arabic one installed yet. To enable it on Windows: <strong>Settings → Time &amp;
                Language → Speech → Manage voices → Add voices → Arabic</strong>. On Mac:{' '}
                <strong>System Settings → Accessibility → Spoken Content → System voice → Manage voices</strong>.
                Chrome/Edge will pick it up automatically afterward — no need to reinstall the app.
              </p>
            </div>
          </div>
        )}

        {!speechSupported && (
          <p className="text-xs text-brown/45 mb-6">
            Note: your browser doesn&rsquo;t support spoken pronunciation — names will still display normally.
          </p>
        )}

        <div className="relative max-w-md mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brown/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or meaning..."
            className="w-full pl-11 pr-4 py-3 rounded-full border border-beige-dark/50 bg-surface outline-none text-brown placeholder:text-brown/40"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center py-16 text-brown/60">No name matches &ldquo;{query}&rdquo;.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((n) => {
              const playing = playingName === n.name;
              return (
                <button
                  key={n.name}
                  onClick={() => handlePlay(n)}
                  disabled={!speechSupported}
                  className={`relative p-5 rounded-2xl bg-surface/70 border text-center transition-colors ${
                    playing ? 'border-gold-deep bg-gold-soft/15' : 'border-beige/70 hover:border-gold-deep/50'
                  } ${!speechSupported ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <span className="absolute top-3 right-3 text-brown/30">
                    {playing ? <Volume2 className="w-4 h-4 text-gold-deep animate-pulse" /> : speechSupported && <VolumeX className="w-4 h-4" />}
                  </span>
                  <span className="text-xs font-semibold text-gold-deep">{ASMA_UL_HUSNA.indexOf(n) + 1}</span>
                  <p className="arabic-text text-3xl text-brown-deep my-2">{n.arabic}</p>
                  <p className="font-display font-semibold text-brown-deep">{n.name}</p>
                  <p className="text-xs text-brown/55 mt-1">{n.meaning}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}