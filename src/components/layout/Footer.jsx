import { Link } from 'react-router-dom';
import { MoonStar, Camera, PlaySquare, Users } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-onyx-deep text-cream/85 overflow-hidden">
      <div className="absolute inset-0 islamic-pattern-gold opacity-[0.06]" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-full bg-gold-soft/20 border border-gold-soft/40 flex items-center justify-center">
              <MoonStar className="w-4 h-4 text-gold-soft" />
            </span>
            <span className="font-display text-lg font-bold text-cream">Noor Quran Academy</span>
          </div>
          <p className="text-sm text-cream/60 leading-relaxed max-w-xs">
            A peaceful, modern home for learning the Qur&rsquo;an, Hadith, and Islamic knowledge &mdash; guided every step of the way.
          </p>
          <div className="flex gap-3 mt-5">
            {[Camera, PlaySquare, Users].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold-soft/20 hover:border-gold-soft/50 transition-colors"
                aria-label="Social link"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-gold-soft">Learn</h4>
          <ul className="space-y-2 text-sm text-cream/65">
            <li><Link to="/quran" className="hover:text-gold-soft transition-colors">Read the Qur&rsquo;an</Link></li>
            <li><Link to="/hadith" className="hover:text-gold-soft transition-colors">Hadith Library</Link></li>
            <li><Link to="/knowledge" className="hover:text-gold-soft transition-colors">Islamic Knowledge</Link></li>
            <li><Link to="/ai-assistant" className="hover:text-gold-soft transition-colors">AI Quran Teacher</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-gold-soft">Explore</h4>
          <ul className="space-y-2 text-sm text-cream/65">
            <li><Link to="/knowledge?tab=duas" className="hover:text-gold-soft transition-colors">Daily Duas</Link></li>
            <li><Link to="/knowledge?tab=salah" className="hover:text-gold-soft transition-colors">Salah Guide</Link></li>
            <li><Link to="/knowledge?tab=ramadan" className="hover:text-gold-soft transition-colors">Ramadan Guide</Link></li>
            <li><Link to="/dashboard" className="hover:text-gold-soft transition-colors">My Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-gold-soft">Company</h4>
          <ul className="space-y-2 text-sm text-cream/65">
            <li><Link to="/features" className="hover:text-gold-soft transition-colors">Features</Link></li>
            <li><Link to="/pricing" className="hover:text-gold-soft transition-colors">Pricing</Link></li>
            <li><Link to="/about" className="hover:text-gold-soft transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-gold-soft transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-gold-soft">Account</h4>
          <ul className="space-y-2 text-sm text-cream/65">
            <li><Link to="/login" className="hover:text-gold-soft transition-colors">Log in</Link></li>
            <li><Link to="/signup" className="hover:text-gold-soft transition-colors">Create account</Link></li>
            <li><Link to="/chatbot" className="hover:text-gold-soft transition-colors">Ask the Islamic Assistant</Link></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        &copy; {new Date().getFullYear()} Noor Quran Academy &middot; Built with care for the Ummah &middot; Quran text &amp; audio via AlQuran Cloud
      </div>
    </footer>
  );
}
