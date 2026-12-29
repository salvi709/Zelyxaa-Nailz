import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppButton } from './components/WhatsAppButton';
import type { RouteId } from './data/studioData';
import { AboutPage } from './pages/AboutPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { CustomOrdersPage } from './pages/CustomOrdersPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { PressOnShopPage } from './pages/PressOnShopPage';

const ROUTE_TITLES: Record<RouteId, string> = {
  home: 'ZELYXAA NAILZ — Bespoke Nail Art & Custom Press-Ons',
  gallery: 'Nail Art Gallery — ZELYXAA NAILZ',
  shop: 'Press-On Nail Shop — ZELYXAA NAILZ',
  'custom-orders': 'Custom Nail Orders — ZELYXAA NAILZ',
  appointments: 'Appointment Booking — ZELYXAA NAILZ',
  about: 'About — ZELYXAA NAILZ',
};

function parseHashRoute(hash: string): { route: RouteId; anchor?: string } {
  const cleaned = hash.replace(/^#\/?/, '');
  if (!cleaned) return { route: 'home' };

  const [pathPart, anchor] = cleaned.split('#');
  switch (pathPart) {
    case 'gallery':
      return { route: 'gallery', anchor };
    case 'shop':
      return { route: 'shop', anchor };
    case 'custom-orders':
      return { route: 'custom-orders', anchor };
    case 'appointments':
      return { route: 'appointments', anchor };
    case 'about':
      return { route: 'about', anchor };
    default:
      return { route: 'home' };
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute(window.location.hash).route);
  const [initialDesignId, setInitialDesignId] = useState<string | null>(null);
  const [initialProductId, setInitialProductId] = useState<string | null>(null);
  const [prefilledDesign, setPrefilledDesign] = useState<string | null>(null);

  const navigate = useCallback((nextRoute: RouteId, anchor?: string) => {
    const hashValue =
      nextRoute === 'home'
        ? '#/'
        : anchor
          ? `#/${nextRoute}#${anchor}`
          : `#/${nextRoute}`;

    if (window.location.hash !== hashValue) {
      window.location.hash = hashValue;
    }

    setRoute(nextRoute);

    if (anchor) {
      window.setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const handleHashChange = () => {
      const { route: nextRoute, anchor } = parseHashRoute(window.location.hash);
      setRoute(nextRoute);
      if (anchor) {
        window.setTimeout(() => {
          document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectGalleryDesign = useCallback(
    (designId: string) => {
      setInitialDesignId(designId);
      navigate('gallery');
    },
    [navigate]
  );

  const handleSelectProduct = useCallback(
    (productId: string) => {
      setInitialProductId(productId);
      navigate('shop');
    },
    [navigate]
  );

  const handleBookWithDesign = useCallback(
    (designTitle: string) => {
      setPrefilledDesign(designTitle);
      navigate('appointments');
    },
    [navigate]
  );

  const clearInitialDesign = useCallback(() => setInitialDesignId(null), []);
  const clearInitialProduct = useCallback(() => setInitialProductId(null), []);
  const clearPrefilledDesign = useCallback(() => setPrefilledDesign(null), []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-light-surface text-light-on-surface font-body antialiased selection:bg-blush selection:text-charcoal">
      <Header activeRoute={route} onNavigate={navigate} />

      {route === 'home' && (
        <HomePage
          onNavigate={navigate}
          onSelectGalleryDesign={handleSelectGalleryDesign}
          onSelectProduct={handleSelectProduct}
        />
      )}
      {route === 'gallery' && (
        <GalleryPage
          initialDesignId={initialDesignId}
          onClearInitialDesign={clearInitialDesign}
          onBookWithDesign={handleBookWithDesign}
        />
      )}
      {route === 'shop' && (
        <PressOnShopPage
          initialProductId={initialProductId}
          onClearInitialProduct={clearInitialProduct}
        />
      )}
      {route === 'custom-orders' && <CustomOrdersPage />}
      {route === 'appointments' && (
        <AppointmentsPage
          prefilledDesign={prefilledDesign}
          onClearPrefilledDesign={clearPrefilledDesign}
        />
      )}
      {route === 'about' && <AboutPage onNavigate={navigate} />}

      <Footer onNavigate={navigate} />
      <WhatsAppButton activeRoute={route} />
    </div>
  );
}
