import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpenText,
  ScrollText,
  Bot,
  Brain,
  Puzzle,
  MoonStar,
  Sun,
  Moon,
  LogOut,
  X,
  Gem,
  Repeat,
  Coins,
  Languages,
  CalendarClock,
  CalendarDays,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

// Each color maps to a fixed, fully-literal Tailwind class set (chip bg,
// chip text, active bg) so the classes are statically detectable.
const CHIP = {
  slate: { bg: 'bg-slate-500/12', text: 'text-slate-600 dark:text-slate-300', activeBg: 'bg-slate-600' },
  amber: { bg: 'bg-amber-500/12', text: 'text-amber-700 dark:text-amber-400', activeBg: 'bg-amber-600' },
  emerald: { bg: 'bg-emerald-500/12', text: 'text-emerald-700 dark:text-emerald-400', activeBg: 'bg-emerald-600' },
  violet: { bg: 'bg-violet-500/12', text: 'text-violet-700 dark:text-violet-400', activeBg: 'bg-violet-600' },
  sky: { bg: 'bg-sky-500/12', text: 'text-sky-700 dark:text-sky-400', activeBg: 'bg-sky-600' },
};

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [{ to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'slate', end: true }],
  },
  {
    label: 'Learn',
    items: [
      { to: '/quran', label: 'Quran', icon: BookOpenText, color: 'amber' },
      { to: '/hadith', label: 'Hadith', icon: ScrollText, color: 'amber' },
      { to: '/asma-ul-husna', label: '99 Names of Allah', icon: Gem, color: 'amber' },
      { to: '/learn-arabic', label: 'Learn Arabic', icon: Languages, color: 'amber', isNew: true },
    ],
  },
  {
    label: 'Practice',
    items: [
      { to: '/hifz', label: 'Hifz Tracker', icon: Brain, color: 'emerald' },
      { to: '/quizzes', label: 'Quizzes', icon: Puzzle, color: 'emerald' },
    ],
  },
  {
    label: 'AI Guidance',
    items: [{ to: '/ai-assistant', label: 'AI Quran Teacher', icon: Bot, color: 'violet' }],
  },
  {
    label: 'Tools',
    items: [
      { to: '/tasbeeh', label: 'Tasbeeh Counter', icon: Repeat, color: 'sky' },
      { to: '/zakat-calculator', label: 'Zakat Calculator', icon: Coins, color: 'sky' },
      { to: '/quran-completion', label: 'Completion Calculator', icon: CalendarClock, color: 'sky', isNew: true },
      { to: '/hijri-calendar', label: 'Hijri Calendar', icon: CalendarDays, color: 'sky', isNew: true },
    ],
  },
];

export default function Sidebar({ onNavigate, onClose }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-cream border-r border-beige/60 dark:border-beige/30">
      <div className="flex items-center justify-between px-5 py-5 border-b border-beige/60 dark:border-beige/30">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-full bg-onyx flex items-center justify-center shrink-0">
            <MoonStar className="w-4 h-4 text-gold-soft" />
          </span>
          <div className="leading-none">
            <p className="font-display font-bold text-brown-deep text-base">Noor Quran</p>
            <p className="text-[10px] uppercase tracking-widest text-gold-deep font-semibold mt-0.5">Academy</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1.5 text-brown/60" aria-label="Close menu">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-3.5 mb-2 text-[10px] font-bold uppercase tracking-widest text-brown/40">{group.label}</p>
            <div className="space-y-1">
              {group.items.map(({ to, label, icon: Icon, color, end, isNew }) => {
                const chip = CHIP[color];
                return (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 px-2.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-onyx text-cream shadow-sm'
                          : 'text-brown/75 hover:bg-cream-deep dark:hover:bg-cream-deep/60'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? `${chip.activeBg} text-white` : `${chip.bg} ${chip.text}`
                          }`}
                        >
                          <Icon className="w-4 h-4" strokeWidth={2} />
                        </span>
                        <span className="flex-1 truncate">{label}</span>
                        {isNew && (
                          <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-gold-soft/30 text-gold-deep shrink-0">
                            New
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-beige/60 dark:border-beige/30 space-y-3">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-sm font-semibold text-brown/75 hover:bg-cream-deep dark:hover:bg-cream-deep/60 transition-colors"
        >
          <span className="w-8 h-8 rounded-lg bg-gold-soft/15 text-gold-deep flex items-center justify-center shrink-0">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </span>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>

        {user && (
          <div className="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-cream-deep/60">
            <span className="w-8 h-8 rounded-full bg-gold-soft/30 border border-gold-deep/30 flex items-center justify-center text-xs font-bold text-brown-deep shrink-0">
              {user.name.slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-brown-deep truncate">{user.name}</p>
              <p className="text-xs text-brown/50 truncate">{user.email}</p>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="p-2 rounded-lg text-brown/50 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors shrink-0"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}