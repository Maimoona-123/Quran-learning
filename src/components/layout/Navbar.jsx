import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, LayoutDashboard, MoonStar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 text-sm font-semibold tracking-wide transition-colors rounded-full ${
      isActive ? 'text-brown-deep bg-gold-soft/40' : 'text-brown/80 hover:text-brown-deep hover:bg-cream-deep'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 backdrop-blur shadow-[0_2px_20px_rgba(74,44,32,0.08)]' : 'bg-cream/70 backdrop-blur-sm'
      } border-b border-beige/60`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 h-18 py-3">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0" onClick={() => setOpen(false)}>
          <span className="relative w-10 h-10 rounded-full bg-onyx flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
            <MoonStar className="w-5 h-5 text-gold-soft" strokeWidth={1.6} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold text-brown-deep">Noor Quran Academy</span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-gold-deep font-semibold">Learn &middot; Reflect &middot; Grow</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {user ? (
            <Link
              to="/dashboard"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-onyx text-cream text-sm font-semibold shadow-md hover:bg-onyx-deep hover:shadow-lg transition-all"
            >
              <LayoutDashboard className="w-4 h-4" /> Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 rounded-full text-brown text-sm font-semibold hover:bg-cream-deep transition-colors">
                Log in
              </Link>
              <Link
                to="/signup"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-onyx text-cream text-sm font-semibold shadow-md hover:bg-onyx-deep hover:shadow-lg transition-all"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button className="lg:hidden p-2 text-brown" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-beige/60 bg-cream px-4 py-4 flex flex-col gap-1">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <div className="h-px bg-beige/70 my-2" />
          {user ? (
            <Link
              to="/dashboard"
              className="text-center px-5 py-2.5 rounded-full bg-onyx text-cream text-sm font-semibold"
              onClick={() => setOpen(false)}
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className={linkClass({ isActive: false })} onClick={() => setOpen(false)}>
                Log in
              </Link>
              <Link
                to="/signup"
                className="mt-1 text-center px-5 py-2.5 rounded-full bg-onyx text-cream text-sm font-semibold"
                onClick={() => setOpen(false)}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
