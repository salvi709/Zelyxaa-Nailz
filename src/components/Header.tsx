import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { RouteId } from '../data/studioData';

interface HeaderProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId, hash?: string) => void;
}

const NAV_LINKS: { id: RouteId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'shop', label: 'Press-On Shop' },
  { id: 'custom-orders', label: 'Custom Orders' },
  { id: 'appointments', label: 'Appointments' },
  { id: 'about', label: 'About' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleLinkClick = (e: React.MouseEvent, route: RouteId) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-blush/55 shadow-[0_1px_12px_-6px_rgba(135,59,101,0.12)]">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-16 sm:h-20 flex items-center justify-between gap-gutter-md">
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="font-display text-headline-sm sm:text-headline-md text-charcoal tracking-tight whitespace-nowrap shrink-0 hover:text-berry transition-colors"
          >
            ZELYXAA NAILZ
          </a>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-gutter-lg xl:gap-gutter-xl"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeRoute === link.id;
              return (
                <a
                  key={link.id}
                  href={`#/${link.id === 'home' ? '' : link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors pb-1 border-b-2 ${
                    isActive
                      ? 'text-berry border-hot-pink'
                      : 'text-charcoal/75 hover:text-berry border-transparent hover:border-blush'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="#/appointments"
              onClick={(e) => handleLinkClick(e, 'appointments')}
              className="hidden sm:inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full btn-berry font-label text-label-lg whitespace-nowrap shrink-0"
            >
              Book Now
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-blush-soft text-berry border border-blush/70 hover:bg-blush/40 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-drawer-title"
        >
          <div
            className="fixed inset-0 bg-charcoal/45 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] min-h-full bg-white border-l border-blush/60 p-gutter-lg shadow-2xl flex flex-col animate-modal-enter">
            <div className="flex items-center justify-between pb-gutter-md border-b border-light-outline-variant">
              <h2
                id="mobile-drawer-title"
                className="font-headline text-headline-sm text-charcoal"
              >
                ZELYXAA NAILZ
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blush-soft text-berry hover:bg-blush/50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="py-gutter-lg flex flex-col gap-gutter-xs">
              {NAV_LINKS.map((link) => {
                const isActive = activeRoute === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#/${link.id === 'home' ? '' : link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`font-title text-title-md py-3 px-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blush-soft text-berry'
                        : 'text-charcoal hover:bg-cream hover:text-berry'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#/appointments"
                onClick={(e) => handleLinkClick(e, 'appointments')}
                className="mt-gutter-md inline-flex items-center justify-center px-gutter-lg py-3.5 rounded-full btn-berry font-label text-label-lg"
              >
                Book Now
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
