import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Target, BookMarked, History as HistoryIcon, Trash2, Trophy, Sparkles, Search, GraduationCap, MessageCircle, Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useQuranData } from '../context/QuranDataContext';
import SectionHeading from '../components/common/SectionHeading';
import { BADGES, computePoints } from '../data/badges';
import PrayerTimesWidget from '../components/dashboard/PrayerTimesWidget';
import HijriWidget from '../components/dashboard/HijriWidget';

export default function DashboardPage() {
  const { user } = useAuth();
  const { bookmarks, toggleBookmark, dailyGoal, updateDailyGoal, todayCount, streak, history, hifz, quizScores } = useQuranData();
  const [goalInput, setGoalInput] = useState(dailyGoal);

  const progressPct = Math.min(100, Math.round((todayCount / dailyGoal) * 100));

  const stats = useMemo(() => {
    const memorizedCount = Object.values(hifz).filter((h) => h.status === 'memorized').length;
    const scores = Object.values(quizScores);
    return {
      streak,
      bookmarksCount: bookmarks.length,
      historyCount: history.length,
      memorizedCount,
      quizzesTaken: scores.length,
      bestQuizScore: scores.length ? Math.max(...scores) : 0,
      avgQuizScore: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0,
    };
  }, [streak, bookmarks.length, history.length, hifz, quizScores]);

  const points = computePoints(stats);
  const earnedBadges = BADGES.filter((b) => b.check(stats));

  return (
    <section className="relative py-14 md:py-20">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Your Journey"
          title={`Assalamu Alaikum, ${user.name.split(' ')[0]}`}
          subtitle="Track your reading streak, daily goals, and saved verses in one place."
          align="left"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <StatCard icon={Flame} label="Day streak" value={streak} accent="text-orange-600" />
          <StatCard icon={Target} label="Ayahs read today" value={`${todayCount} / ${dailyGoal}`} accent="text-gold-deep" />
          <StatCard icon={BookMarked} label="Bookmarked Ayahs" value={bookmarks.length} accent="text-brown-deep" />
          <StatCard icon={Sparkles} label="Points" value={points} accent="text-purple-600" />
        </div>

        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-brown/40 mb-3">Quick Tools</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { to: '/quran-search', icon: Search, label: 'Verse Search' },
              { to: '/knowledge', icon: GraduationCap, label: 'Knowledge' },
              { to: '/chatbot', icon: MessageCircle, label: 'Islamic Chatbot' },
              { to: '/prayer-times', icon: Compass, label: 'Full Qibla View' },
            ].map(({ to, icon: Icon, label }) => (
              <Link
                key={to}
                to={to}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-surface/70 border border-beige/70 hover:border-gold-deep/50 hover:-translate-y-0.5 transition-all text-center"
              >
                <span className="w-9 h-9 rounded-lg bg-onyx flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold-soft" />
                </span>
                <span className="text-xs font-semibold text-brown-deep">{label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 mb-10">
          <PrayerTimesWidget />
          <HijriWidget />
        </div>

        <div className="mb-10">
          <div className="p-6 rounded-2xl bg-surface/70 border border-beige/70">
            <div className="flex items-center gap-2 mb-5">
              <Trophy className="w-5 h-5 text-gold-deep" />
              <h3 className="font-display text-xl font-semibold text-brown-deep">Achievements</h3>
              <span className="text-xs text-brown/45 ml-auto">{earnedBadges.length} / {BADGES.length} earned</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {BADGES.map((b) => {
                const earned = b.check(stats);
                return (
                  <div
                    key={b.id}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border transition-colors ${
                      earned ? 'border-gold-deep/40 bg-gold-soft/15' : 'border-beige/60 bg-cream-deep/30 opacity-50'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{b.icon}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-brown-deep truncate">{b.label}</p>
                      <p className="text-xs text-brown/50 truncate">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 mb-10">
          <div className="p-6 rounded-2xl bg-surface/70 border border-beige/70">
            <h3 className="font-display text-xl font-semibold text-brown-deep mb-4">Daily reading goal</h3>
            <div className="h-3 rounded-full bg-cream-deep overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-gold-deep to-gold-soft transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-sm text-brown/60 mb-5">{progressPct}% of today&rsquo;s goal complete</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateDailyGoal(Number(goalInput) || 1);
              }}
              className="flex items-center gap-3"
            >
              <label htmlFor="goal" className="text-sm text-brown/70 shrink-0">
                Ayahs per day:
              </label>
              <input
                id="goal"
                type="number"
                min="1"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                className="w-24 px-3 py-2 rounded-lg border border-beige-dark/50 bg-surface outline-none text-brown"
              />
              <button type="submit" className="px-4 py-2 rounded-full bg-onyx text-cream text-sm font-semibold hover:bg-onyx-deep transition-colors">
                Save
              </button>
            </form>
          </div>

          <div className="p-6 rounded-2xl bg-surface/70 border border-beige/70">
            <div className="flex items-center gap-2 mb-4">
              <HistoryIcon className="w-5 h-5 text-gold-deep" />
              <h3 className="font-display text-xl font-semibold text-brown-deep">Learning history</h3>
            </div>
            {history.length === 0 ? (
              <p className="text-sm text-brown/55">No reading logged yet — open a Surah to get started.</p>
            ) : (
              <ul className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {[...history].reverse().map((h, i) => (
                  <li key={i} className="flex items-center justify-between text-sm p-2.5 rounded-lg bg-cream-deep/60">
                    <span className="text-brown-deep font-medium">{h.surahName}</span>
                    <span className="text-brown/50">{h.ayahsRead} ayahs &middot; {h.date}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-surface/70 border border-beige/70">
          <div className="flex items-center gap-2 mb-5">
            <BookMarked className="w-5 h-5 text-gold-deep" />
            <h3 className="font-display text-xl font-semibold text-brown-deep">Saved Ayahs</h3>
          </div>
          {bookmarks.length === 0 ? (
            <p className="text-sm text-brown/55">
              You haven&rsquo;t bookmarked any verses yet.{' '}
              <Link to="/quran" className="text-gold-deep font-semibold hover:underline">
                Browse the Qur&rsquo;an
              </Link>{' '}
              to save your favorites.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {bookmarks.map((b) => (
                <div key={b.number} className="p-5 rounded-xl bg-cream-deep/60 border border-beige/60">
                  <div className="flex justify-between items-start gap-3">
                    <p className="arabic-text text-lg text-brown-deep flex-1 text-right">{b.arabic}</p>
                    <button
                      onClick={() => toggleBookmark(b)}
                      className="p-1.5 rounded-full text-brown/40 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                      aria-label="Remove bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-brown/60 mt-2 line-clamp-2">{b.english}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="flex items-center gap-4 p-6 rounded-2xl bg-surface/70 border border-beige/70">
      <span className="w-12 h-12 rounded-xl bg-cream-deep flex items-center justify-center shrink-0">
        <Icon className={`w-6 h-6 ${accent}`} />
      </span>
      <div>
        <p className="text-2xl font-display font-bold text-brown-deep">{value}</p>
        <p className="text-xs uppercase tracking-wide text-brown/50 mt-0.5">{label}</p>
      </div>
    </div>
  );
}