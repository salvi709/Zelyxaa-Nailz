import {
  ArrowRight,
  Brush,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Flower2,
  MessageCircle,
  RefreshCw,
  Ruler,
  Sparkles,
  Star,
} from 'lucide-react';
import { StudioImage } from '../components/StudioImage';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  HOME_FEATURED_GALLERY,
  HOME_TRENDING_SETS,
  INSTAGRAM_STRIP,
  STUDIO_IMAGES,
  STUDIO_TESTIMONIALS,
  type RouteId,
} from '../data/studioData';

interface HomePageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onSelectGalleryDesign: (designId: string) => void;
  onSelectProduct: (productId: string) => void;
}

const TRUST_HIGHLIGHTS = [
  { icon: Flower2, title: 'Japanese Soft Gel', subtitle: 'Gentle, long-wear' },
  { icon: Brush, title: 'Hand-Painted', subtitle: 'Zero mass prints' },
  { icon: RefreshCw, title: 'Reusable Sets', subtitle: 'Wear again & again' },
  { icon: MessageCircle, title: '1-on-1 Consult', subtitle: 'Direct on WhatsApp' },
];

const STUDIO_FEATURES = [
  'Structured Gel & BIAB',
  'Gel-X Soft Extensions',
  'Bridal & Event Sets',
  'Hospital-Grade Hygiene',
];

export function HomePage({
  onNavigate,
  onSelectGalleryDesign,
  onSelectProduct,
}: HomePageProps) {
  return (
    <div className="flex-1 animate-fade-up">
      {/* 1. Editorial Hero Section with Pinterest-Inspired Collage */}
      <section className="hero-editorial-wash border-b border-blush/50">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pt-gutter-lg md:pt-12 pb-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg min-w-0">
              <div className="inline-flex items-center gap-2 w-fit">
                <span className="h-px w-7 bg-hot-pink" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-berry">
                  Bespoke Nail Studio &amp; Press-On Atelier
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile sm:text-display-md lg:text-display-lg text-charcoal text-balance">
                Wearable Nail Art, Crafted Like{' '}
                <em className="italic font-medium text-berry">Fine Jewellery.</em>
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                From sunlit studio manicures to hand-painted luxury press-on sets shipped to your door — every set is sculpted for effortless, everyday elegance.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="btn-berry inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-white text-berry border border-blush font-label text-label-lg whitespace-nowrap shrink-0 shadow-xs transition-all hover:bg-blush-soft hover:border-hot-pink hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Shop Press-Ons</span>
                </button>
              </div>

              {/* 4 Trust Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-md border-t border-blush/60">
                {TRUST_HIGHLIGHTS.map(({ icon: Icon, title, subtitle }, idx) => {
                  const isLavender = idx % 2 === 1;
                  return (
                    <div key={title} className="flex flex-col gap-gutter-xs min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border shrink-0 ${
                          isLavender
                            ? 'bg-lavender-soft border-lavender/70 text-light-secondary'
                            : 'bg-blush-soft border-blush/70 text-berry'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                      </span>
                      <span className="font-title text-title-md text-charcoal leading-snug pt-0.5">
                        {title}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {subtitle}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Curated 3-Photo Editorial Collage */}
            <div className="lg:col-span-6 min-w-0 relative isolate">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 -z-10 translate-x-2 translate-y-2 rounded-xl bg-lavender/45 border border-lavender/60"
              />
              <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
                <button
                  type="button"
                  onClick={() => onSelectGalleryDesign('travertine-petal-set')}
                  aria-label="Inspect Travertine Petal Set in gallery"
                  className="group col-span-7 relative rounded-xl overflow-hidden bg-blush-soft ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.3)] aspect-[3/4] cursor-pointer"
                >
                  <StudioImage
                    src={STUDIO_IMAGES.heroNailArt}
                    alt="Sheer blush pink almond nails with 3D floral and pearl accents on warm travertine stone"
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent text-left">
                    <span className="font-body text-label-sm font-normal text-blush-soft block">
                      3D Floral Lookbook
                    </span>
                    <span className="font-headline text-headline-sm text-white">
                      Travertine Petal Set
                    </span>
                  </div>
                </button>

                <div className="col-span-5 relative">
                  <div className="absolute inset-0 grid grid-rows-2 gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectGalleryDesign('rose-glazed-chrome')}
                      aria-label="Inspect Rose Glazed Chrome in gallery"
                      className="group relative rounded-xl overflow-hidden bg-blush-soft ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.28)] min-h-0 w-full cursor-pointer"
                    >
                      <StudioImage
                        src={STUDIO_IMAGES.nailPinkChrome}
                        alt="Rose Glazed Chrome almond nails"
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('custom-orders')}
                      aria-label="Design a custom press-on nail set"
                      className="group relative rounded-xl overflow-hidden bg-blush-soft ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.28)] min-h-0 w-full cursor-pointer"
                    >
                      <StudioImage
                        src={STUDIO_IMAGES.pressonSetBox}
                        alt="Luxury custom press-on nail set in presentation box"
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent text-left">
                        <span className="font-label text-label-sm text-white flex items-center justify-between gap-1">
                          <span>Custom Sets</span>
                          <ArrowRight className="w-3.5 h-3.5 text-blush shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Nail Art Collection */}
      <section className="bg-white py-section border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-berry">
                Curated Moodboard
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Featured <em className="italic font-medium text-berry">Nail Art</em>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-berry hover:text-hot-pink-deep transition-colors cursor-pointer w-fit group"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
            {HOME_FEATURED_GALLERY.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectGalleryDesign(item.id)}
                className="group text-left rounded-xl bg-cream/60 border border-light-outline-variant overflow-hidden shadow-xs transition-all hover:-translate-y-1 hover:border-hot-pink/70 hover:shadow-card-hover flex flex-col h-full cursor-pointer min-w-0"
              >
                <div className="overflow-hidden aspect-[3/4] w-full bg-blush-soft">
                  <StudioImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 sm:p-gutter-md flex flex-col gap-gutter-xs flex-1 justify-between bg-white">
                  <h3 className="font-title text-title-md text-charcoal group-hover:text-berry transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                    {item.category} · <span className="text-berry font-medium">{item.fromPrice}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Promotional Section A: Nail Art Appointments */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 relative isolate">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 -z-10 -translate-x-1.5 translate-y-2 rounded-xl bg-blush/45 border border-blush/70"
              />
              <div className="rounded-xl overflow-hidden ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.24)] aspect-[4/3] bg-blush-soft">
                <StudioImage
                  src={STUDIO_IMAGES.studioAppointment}
                  alt="ZELYXAA NAILZ sunlit private studio interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-gutter-md min-w-0">
              <span className="font-label text-label-md uppercase tracking-widest text-berry">
                In-Studio Experience
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                Private Nail Art <em className="italic font-medium text-berry">Appointments</em>
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Unwind in our calm, sunlit private studio. Whether you want structured BIAB overlays, delicate micro French tips, or bespoke 3D bridal artistry, every appointment includes thorough cuticle care and unhurried attention.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                {STUDIO_FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-gutter-sm font-body text-body-md text-charcoal"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-hot-pink-deep shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('appointments')}
                  className="btn-berry inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request an Appointment</span>
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Promotional Section B: Custom Press-On Nails */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pb-section">
          <div className="rounded-xl bg-gradient-to-br from-blush-soft via-white to-lavender-soft border border-blush/80 shadow-sm p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md order-2 lg:order-1 min-w-0">
              <span className="font-label text-label-md uppercase tracking-widest text-berry">
                Made to Measure
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                Custom Press-On <em className="italic font-medium text-berry">Nail Designs</em>
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Have a Pinterest board or outfit you want matched? Choose your shape, length, and colour palette, then share your inspiration photos directly with us on WhatsApp for a one-of-a-kind reusable set.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('custom-orders')}
                  className="btn-berry inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Design Custom Set</span>
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'sizing-guide')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-berry hover:text-hot-pink-deep transition-colors cursor-pointer"
                >
                  <span>Read Sizing Guide</span>
                  <Ruler className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-lg overflow-hidden ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.28)] aspect-[4/3] bg-blush-soft">
                <StudioImage
                  src={STUDIO_IMAGES.pressonSetBox}
                  alt="Luxury custom press-on nail set in presentation box"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trending & Featured Press-On Nail Products */}
      <section className="bg-white py-section border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-berry">
                Ready to Ship
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Trending <em className="italic font-medium text-berry">Press-On Sets</em>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-berry hover:text-hot-pink-deep transition-colors cursor-pointer w-fit group"
            >
              <span>Shop All Sets</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {HOME_TRENDING_SETS.map((set) => (
              <article
                key={set.id}
                className="group rounded-xl bg-white border border-light-outline-variant overflow-hidden shadow-xs flex flex-col h-full transition-all hover:-translate-y-1 hover:border-hot-pink/70 hover:shadow-card-hover"
              >
                <div className="aspect-[4/3] overflow-hidden bg-blush-soft">
                  <StudioImage
                    src={set.image}
                    alt={set.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <h3 className="font-title text-title-lg text-charcoal group-hover:text-berry transition-colors">
                        {set.name}
                      </h3>
                      <span className="font-mono text-mono-md font-semibold text-berry tabular-nums shrink-0">
                        {set.price}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                      {set.meta}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(set.productId)}
                    className="btn-berry inline-flex items-center justify-center w-full py-2.5 rounded-full font-label text-label-md cursor-pointer"
                  >
                    View Set
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. About the Nail Artist */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 relative isolate">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 -z-10 translate-x-2 translate-y-2 rounded-xl bg-lavender/45 border border-lavender/70"
              />
              <div className="rounded-xl overflow-hidden ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.24)] aspect-[3/4] bg-lavender-soft">
                <StudioImage
                  src={STUDIO_IMAGES.artistPortrait}
                  alt="Zelyxaa, founder and lead nail artist at ZELYXAA NAILZ"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md min-w-0">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Meet the Artist
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                Tiny Canvases, <em className="italic font-medium text-berry">Obsessive Detail.</em>
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Hi, I&apos;m Zelyxaa — founder and lead nail artist. I started ZELYXAA NAILZ with one belief: your nails should feel like a personal moodboard, never a rushed assembly-line appointment. Every gel overlay and press-on tip is hand-painted using salon-grade Japanese and Korean soft gels.
              </p>
              <div className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3 rounded-full border border-blush bg-white text-berry font-label text-label-lg whitespace-nowrap shrink-0 shadow-xs hover:bg-blush-soft hover:border-hot-pink transition-all cursor-pointer"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials (Sample Placeholders) */}
      <section className="bg-lavender-soft py-section border-y border-lavender/60">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Client Love
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Worn &amp; <em className="italic font-medium text-berry">Adored</em>
              </h2>
            </div>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Sample placeholder testimonials — replace with real client reviews
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {STUDIO_TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="rounded-xl bg-white border border-lavender/60 p-gutter-lg shadow-xs flex flex-col justify-between gap-gutter-md h-full transition-shadow hover:shadow-card-hover"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div
                    className="flex items-center gap-1 text-hot-pink"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-lavender/40">
                  <p className="font-title text-title-md text-charcoal">
                    {t.name}
                  </p>
                  <p className="font-body text-body-md text-berry">
                    {t.service}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Instagram-Inspired Photo Gallery */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-berry">
                {SITE_CONFIG.instagramHandle}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Fresh From the <em className="italic font-medium text-berry">Studio</em>
              </h2>
            </div>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-berry hover:text-hot-pink-deep transition-colors w-fit"
            >
              <span>Follow on Instagram</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md">
            {INSTAGRAM_STRIP.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onNavigate('gallery')}
                className="group rounded-lg overflow-hidden aspect-square border border-light-outline-variant bg-blush-soft shadow-xs transition-all hover:-translate-y-0.5 hover:border-hot-pink hover:shadow-card-hover cursor-pointer"
              >
                <StudioImage
                  src={photo.image}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
