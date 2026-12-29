import {
  STUDIO_ADDRESS,
  STUDIO_EMAIL,
  STUDIO_HOURS,
  STUDIO_PHONE_DISPLAY,
  type RouteId,
} from '../data/studioData';

interface FooterProps {
  onNavigate: (route: RouteId, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, route: RouteId, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="bg-charcoal text-cream border-t-4 border-hot-pink/80">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-display text-headline-md text-white tracking-wide">
            ZELYXAA NAILZ
          </span>
          <p className="font-body text-body-md text-cream/80 max-w-xs">
            Bespoke nail artistry, studio appointments, and hand-painted press-on sets crafted with care.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-blush">Explore</h3>
          <nav aria-label="Footer navigation" className="flex flex-col gap-gutter-xs">
            <a
              href="#/"
              onClick={(e) => go(e, 'home')}
              className="font-body text-body-md text-cream/80 hover:text-blush transition-colors w-fit"
            >
              Home
            </a>
            <a
              href="#/gallery"
              onClick={(e) => go(e, 'gallery')}
              className="font-body text-body-md text-cream/80 hover:text-blush transition-colors w-fit"
            >
              Nail Art Gallery
            </a>
            <a
              href="#/shop"
              onClick={(e) => go(e, 'shop')}
              className="font-body text-body-md text-cream/80 hover:text-blush transition-colors w-fit"
            >
              Press-On Shop
            </a>
            <a
              href="#/custom-orders"
              onClick={(e) => go(e, 'custom-orders')}
              className="font-body text-body-md text-cream/80 hover:text-blush transition-colors w-fit"
            >
              Custom Nail Orders
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-blush">Studio</h3>
          <nav aria-label="Studio links" className="flex flex-col gap-gutter-xs">
            <a
              href="#/appointments"
              onClick={(e) => go(e, 'appointments')}
              className="font-body text-body-md text-cream/80 hover:text-blush transition-colors w-fit"
            >
              Book Appointment
            </a>
            <a
              href="#/shop#sizing-guide"
              onClick={(e) => go(e, 'shop', 'sizing-guide')}
              className="font-body text-body-md text-cream/80 hover:text-blush transition-colors w-fit"
            >
              Nail Sizing Guide
            </a>
            <a
              href="#/about"
              onClick={(e) => go(e, 'about')}
              className="font-body text-body-md text-cream/80 hover:text-blush transition-colors w-fit"
            >
              About Zelyxaa
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-blush">
            Contact &amp; Hours
          </h3>
          <p className="font-body text-body-md text-cream/80">{STUDIO_ADDRESS}</p>
          <p className="font-body text-body-md text-cream/80">
            WhatsApp: {STUDIO_PHONE_DISPLAY}
          </p>
          <p className="font-body text-body-md text-cream/80">{STUDIO_EMAIL}</p>
          <p className="font-body text-body-md text-cream/80">{STUDIO_HOURS}</p>
        </div>
      </div>
      <div className="border-t border-white/10 pt-gutter-md pb-24 sm:pb-gutter-md text-center px-gutter-md flex flex-col gap-1">
        <p className="font-body text-body-md text-cream/80">
          © 2026 ZELYXAA NAILZ. All rights reserved.
        </p>
        <p className="font-body text-label-sm font-normal text-lavender/80">
          Preview build — sample pricing, contact details, and reviews shown as placeholders.
        </p>
      </div>
    </footer>
  );
}
