import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, MoonStar } from 'lucide-react';
import Sidebar from './Sidebar';

export default function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 fixed inset-y-0 left-0 z-30">
        <Sidebar />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-brown-deep/40 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-72 max-w-[85%] h-full shadow-2xl">
            <Sidebar onNavigate={() => setDrawerOpen(false)} onClose={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 lg:ml-72 min-w-0">
        {/* Mobile top bar */}
        <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between px-4 h-16 bg-cream/95 backdrop-blur border-b border-beige/60">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-onyx flex items-center justify-center">
              <MoonStar className="w-4 h-4 text-gold-soft" />
            </span>
            <span className="font-display font-bold text-brown-deep">Noor Quran Academy</span>
          </div>
          <button onClick={() => setDrawerOpen(true)} className="p-2 text-brown" aria-label="Open menu">
            <Menu className="w-6 h-6" />
          </button>
        </header>

        <main className="min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
