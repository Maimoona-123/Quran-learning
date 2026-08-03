import { Link } from 'react-router-dom';
import { MoonStar } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 px-4">
      <MoonStar className="w-12 h-12 text-gold-deep mb-6" />
      <h1 className="font-display text-4xl font-semibold text-brown-deep mb-3">Page not found</h1>
      <p className="text-brown/60 max-w-md mb-8">
        This page seems to have wandered off. Let&rsquo;s guide you back to familiar ground.
      </p>
      <Link to="/" className="px-7 py-3 rounded-full bg-onyx text-cream font-semibold hover:bg-onyx-deep transition-colors">
        Return home
      </Link>
    </section>
  );
}
