import { useState } from 'react';
import { Compass, Sunrise, Sunset, MoonStar, Clock, AlertCircle, Loader2, LocateFixed } from 'lucide-react';
import { getPrayerData, getQiblaBearing, getCurrentPosition } from '../services/prayerApi';
import SectionHeading from '../components/common/SectionHeading';

const PRAYER_ICONS = {
  Fajr: Sunrise,
  Sunrise: Sunrise,
  Dhuhr: Clock,
  Asr: Clock,
  Maghrib: Sunset,
  Isha: MoonStar,
};

const DISPLAY_PRAYERS = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export default function PrayerTimesPage() {
  const [status, setStatus] = useState('idle'); // idle | loading | ready | error
  const [error, setError] = useState('');
  const [data, setData] = useState(null);
  const [qibla, setQibla] = useState(null);

  async function handleLocate() {
    setStatus('loading');
    setError('');
    try {
      const { latitude, longitude } = await getCurrentPosition();
      const [prayerData, bearing] = await Promise.all([
        getPrayerData(latitude, longitude),
        Promise.resolve(getQiblaBearing(latitude, longitude)),
      ]);
      setData(prayerData);
      setQibla(bearing);
      setStatus('ready');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  return (
    <section className="relative py-10 md:py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Tools"
          arabicEyebrow="مواقيت الصلاة والقبلة"
          title="Prayer Times & Qibla"
          subtitle="Get today's prayer timings, the Hijri date, and your Qibla direction based on your location."
          align="left"
        />

        {status === 'idle' || status === 'error' ? (
          <div className="text-center p-10 rounded-3xl bg-surface/70 border border-beige/70">
            <Compass className="w-12 h-12 text-gold-deep mx-auto mb-4" />
            <p className="text-brown/70 mb-6 max-w-sm mx-auto">
              We need your location to calculate accurate prayer times and the Qibla direction from where you are.
            </p>
            {error && (
              <div className="flex items-center gap-2 justify-center mb-5 text-sm text-red-700 dark:text-red-400">
                <AlertCircle className="w-4 h-4 shrink-0" /> {error}
              </div>
            )}
            <button
              onClick={handleLocate}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-onyx text-cream font-semibold hover:bg-onyx-deep transition-colors"
            >
              <LocateFixed className="w-4 h-4" /> Use my location
            </button>
          </div>
        ) : status === 'loading' ? (
          <div className="flex items-center justify-center py-24 text-brown/60 gap-2">
            <Loader2 className="w-5 h-5 animate-spin" /> Fetching prayer times...
          </div>
        ) : (
          <div className="space-y-8">
            <div className="p-6 rounded-2xl bg-onyx text-cream text-center">
              <p className="text-xs uppercase tracking-widest text-gold-soft font-semibold mb-2">Today, Hijri</p>
              <p className="font-display text-2xl">
                {data.hijri.day} {data.hijri.month.en} {data.hijri.year} AH
              </p>
              <p className="text-cream/60 text-sm mt-1">{data.gregorian.date} CE</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {DISPLAY_PRAYERS.map((name) => {
                const Icon = PRAYER_ICONS[name];
                return (
                  <div key={name} className="p-5 rounded-2xl bg-surface/70 border border-beige/70 text-center">
                    <Icon className="w-5 h-5 text-gold-deep mx-auto mb-2" />
                    <p className="font-display font-semibold text-brown-deep">{name}</p>
                    <p className="text-sm text-brown/60 mt-1">{data.timings[name]}</p>
                  </div>
                );
              })}
            </div>

            <div className="p-8 rounded-3xl bg-surface/70 border border-beige/70 text-center">
              <p className="text-xs uppercase tracking-widest text-gold-deep font-semibold mb-6">Qibla Direction</p>
              <div className="relative w-48 h-48 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full border-2 border-beige-dark/40" />
                {['N', 'E', 'S', 'W'].map((dir, i) => (
                  <span
                    key={dir}
                    className="absolute text-xs font-semibold text-brown/40"
                    style={{
                      top: i === 0 ? '4px' : i === 2 ? 'auto' : '50%',
                      bottom: i === 2 ? '4px' : 'auto',
                      left: i === 3 ? '4px' : i === 1 ? 'auto' : '50%',
                      right: i === 1 ? '4px' : 'auto',
                      transform: i === 0 || i === 2 ? 'translateX(-50%)' : 'translateY(-50%)',
                    }}
                  >
                    {dir}
                  </span>
                ))}
                <div
                  className="absolute top-1/2 left-1/2 w-1 h-20 origin-bottom -translate-x-1/2 -translate-y-full transition-transform duration-500"
                  style={{ transform: `translateX(-50%) translateY(-100%) rotate(${qibla}deg)` }}
                >
                  <div className="w-full h-full bg-gradient-to-t from-gold-deep to-transparent rounded-full" />
                  <Compass className="w-6 h-6 text-gold-deep absolute -top-3 left-1/2 -translate-x-1/2" />
                </div>
                <div className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-onyx -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="text-brown-deep font-semibold">{qibla.toFixed(1)}&deg; from North</p>
              <p className="text-xs text-brown/50 mt-1">Face this bearing to align with the Kaaba in Makkah</p>
            </div>

            <button
              onClick={handleLocate}
              className="mx-auto flex items-center gap-2 px-5 py-2.5 rounded-full border border-beige-dark/50 text-brown font-semibold hover:bg-cream-deep transition-colors"
            >
              <LocateFixed className="w-4 h-4" /> Refresh location
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
