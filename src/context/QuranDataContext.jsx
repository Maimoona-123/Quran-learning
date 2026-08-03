import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';

const QuranDataContext = createContext(null);

function storageKey(userId, name) {
  return `nqa_${name}_${userId || 'guest'}`;
}

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function QuranDataProvider({ children }) {
  const { user } = useAuth();
  const uid = user?.id || 'guest';

  const [bookmarks, setBookmarks] = useState([]);
  const [lastRead, setLastRead] = useState(null); // { surahNumber, surahName, ayahNumber }
  const [dailyGoal, setDailyGoal] = useState(10); // ayahs per day
  const [history, setHistory] = useState([]); // [{ date, surahName, ayahsRead }]
  const [hifz, setHifz] = useState({}); // { [surahNumber]: { status, updatedAt } }
  const [quizScores, setQuizScores] = useState({}); // { [quizId]: bestScorePct }

  useEffect(() => {
    setBookmarks(load(storageKey(uid, 'bookmarks'), []));
    setLastRead(load(storageKey(uid, 'lastread'), null));
    setDailyGoal(load(storageKey(uid, 'goal'), 10));
    setHistory(load(storageKey(uid, 'history'), []));
    setHifz(load(storageKey(uid, 'hifz'), {}));
    setQuizScores(load(storageKey(uid, 'quizscores'), {}));
  }, [uid]);

  const persist = useCallback(
    (name, value) => localStorage.setItem(storageKey(uid, name), JSON.stringify(value)),
    [uid]
  );

  const toggleBookmark = useCallback(
    (ayah) => {
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.number === ayah.number);
        const next = exists ? prev.filter((b) => b.number !== ayah.number) : [...prev, ayah];
        persist('bookmarks', next);
        return next;
      });
    },
    [persist]
  );

  const isBookmarked = useCallback((ayahNumber) => bookmarks.some((b) => b.number === ayahNumber), [bookmarks]);

  const updateLastRead = useCallback(
    (data) => {
      setLastRead(data);
      persist('lastread', data);
    },
    [persist]
  );

  const logReading = useCallback(
    (surahName, ayahsRead) => {
      setHistory((prev) => {
        const today = new Date().toISOString().slice(0, 10);
        const existingIdx = prev.findIndex((h) => h.date === today && h.surahName === surahName);
        let next;
        if (existingIdx >= 0) {
          next = [...prev];
          next[existingIdx] = { ...next[existingIdx], ayahsRead: next[existingIdx].ayahsRead + ayahsRead };
        } else {
          next = [...prev, { date: today, surahName, ayahsRead }];
        }
        persist('history', next);
        return next;
      });
    },
    [persist]
  );

  const updateDailyGoal = useCallback(
    (value) => {
      setDailyGoal(value);
      persist('goal', value);
    },
    [persist]
  );

  const setHifzStatus = useCallback(
    (surahNumber, surahName, status) => {
      setHifz((prev) => {
        const next = { ...prev, [surahNumber]: { surahName, status, updatedAt: new Date().toISOString() } };
        persist('hifz', next);
        return next;
      });
    },
    [persist]
  );

  const recordQuizScore = useCallback(
    (quizId, scorePct) => {
      setQuizScores((prev) => {
        const best = Math.max(prev[quizId] ?? 0, scorePct);
        const next = { ...prev, [quizId]: best };
        persist('quizscores', next);
        return next;
      });
    },
    [persist]
  );

  const todayCount = history
    .filter((h) => h.date === new Date().toISOString().slice(0, 10))
    .reduce((sum, h) => sum + h.ayahsRead, 0);

  const streak = (() => {
    const days = new Set(history.map((h) => h.date));
    let count = 0;
    let d = new Date();
    while (days.has(d.toISOString().slice(0, 10))) {
      count += 1;
      d.setDate(d.getDate() - 1);
    }
    return count;
  })();

  return (
    <QuranDataContext.Provider
      value={{
        bookmarks,
        toggleBookmark,
        isBookmarked,
        lastRead,
        updateLastRead,
        history,
        logReading,
        dailyGoal,
        updateDailyGoal,
        todayCount,
        streak,
        hifz,
        setHifzStatus,
        quizScores,
        recordQuizScore,
      }}
    >
      {children}
    </QuranDataContext.Provider>
  );
}

export function useQuranData() {
  const ctx = useContext(QuranDataContext);
  if (!ctx) throw new Error('useQuranData must be used within QuranDataProvider');
  return ctx;
}
