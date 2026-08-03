import CornerOrnament from './CornerOrnament';
import { MoonStar } from 'lucide-react';

export default function AuthCard({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center py-16 px-4">
      <div className="absolute inset-0 islamic-pattern opacity-[0.05] pointer-events-none" />
      <div className="relative w-full max-w-md">
        <div className="relative rounded-3xl bg-surface/80 border border-beige-dark/40 shadow-[0_30px_60px_-20px_rgba(74,44,32,0.25)] p-8 md:p-10">
          <CornerOrnament className="absolute -top-1 -left-1 w-12 h-12" />
          <CornerOrnament className="absolute -top-1 -right-1 w-12 h-12" flip />
          <div className="flex flex-col items-center text-center mb-8">
            <span className="w-12 h-12 rounded-full bg-onyx flex items-center justify-center mb-4">
              <MoonStar className="w-5 h-5 text-gold-soft" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep mb-2">{eyebrow}</span>
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-brown-deep">{title}</h1>
            {subtitle && <p className="text-sm text-brown/60 mt-2">{subtitle}</p>}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
