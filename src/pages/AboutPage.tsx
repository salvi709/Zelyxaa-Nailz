import { ExternalLink, Heart, Palette, ShieldCheck } from 'lucide-react';
import { StudioImage } from '../components/StudioImage';
import { SITE_CONFIG } from '../config/siteConfig';
import { STUDIO_IMAGES, type RouteId } from '../data/studioData';

interface AboutPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
}

const PHILOSOPHY_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Natural Nail Health First',
    description:
      'We use HEMA-free Japanese and Korean soft gels, gentle e-file prep, and hospital-grade autoclave sterilisation for every tool.',
  },
  {
    icon: Palette,
    title: 'Hand-Painted Craftsmanship',
    description:
      'Every press-on set is painted layer by layer with salon builder gel — giving you durable, reusable sets that never crack or peel.',
  },
  {
    icon: Heart,
    title: 'Unhurried 1-on-1 Attention',
    description:
      'No noisy walk-in queues. Every appointment and custom WhatsApp order receives dedicated colour-matching and design care.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="flex-1 animate-fade-up">
      {/* Brand Story & Artist Introduction */}
      <section className="hero-editorial-wash border-b border-blush/60">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pt-gutter-xl pb-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 relative isolate">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 -z-10 translate-x-2 translate-y-2 rounded-xl bg-lavender/45 border border-lavender/70"
              />
              <div className="rounded-xl overflow-hidden ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.26)] aspect-[3/4] bg-lavender-soft">
                <StudioImage
                  src={STUDIO_IMAGES.artistPortrait}
                  alt="Zelyxaa, founder of ZELYXAA NAILZ"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-2 w-fit">
                <span className="h-px w-6 bg-hot-pink" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-berry">
                  The Brand Story
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-lg text-charcoal text-balance">
                Born From a Love of Slow Beauty &amp;{' '}
                <em className="italic font-medium text-berry">Miniature Art.</em>
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                ZELYXAA NAILZ began at a sunlit wooden desk with a single set of fine liner brushes and a desire to make nail art feel personal, editorial, and unhurried. What started as custom press-ons for friends quickly grew into a dual studio and online atelier serving both local appointment guests and press-on collectors worldwide.
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Whether you sit in our studio chair for two hours of quiet self-care or unbox a custom-measured press-on set at home, every nail is treated as a tiny, wearable canvas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Philosophy */}
      <section className="bg-gradient-to-br from-blush-soft via-white to-lavender-soft border-b border-blush/60 py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-widest text-berry">
              Work Philosophy
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Three Pillars Behind <em className="italic font-medium text-berry">Every Set</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PHILOSOPHY_PILLARS.map(({ icon: Icon, title, description }, idx) => {
              const isLavender = idx === 1;
              return (
                <article
                  key={title}
                  className="rounded-xl bg-white border border-blush/60 p-gutter-lg shadow-xs flex flex-col gap-gutter-sm h-full transition-shadow hover:shadow-card-hover"
                >
                  <span
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-lg border shrink-0 ${
                      isLavender
                        ? 'bg-lavender-soft border-lavender/70 text-light-secondary'
                        : 'bg-blush-soft border-blush/70 text-berry'
                    }`}
                  >
                    <Icon className="w-5.5 h-5.5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-lg text-charcoal pt-1">
                    {title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio Photography & Instagram CTA */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase tracking-widest text-berry">
                {SITE_CONFIG.instagramHandle}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                Come Say Hi on <em className="italic font-medium text-berry">Instagram</em>
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Follow along for daily nail sets, behind-the-scenes 3D sculpting reels, seasonal colour drops, and last-minute studio openings.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-berry inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0"
                >
                  <span>Follow {SITE_CONFIG.instagramHandle}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('appointments')}
                  className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full border border-blush bg-white text-berry font-label text-label-lg whitespace-nowrap shrink-0 shadow-xs hover:bg-blush-soft hover:border-hot-pink transition-all cursor-pointer"
                >
                  <span>Book Studio Visit</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 relative isolate">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 -z-10 translate-x-2 translate-y-2 rounded-xl bg-blush/45 border border-blush/70"
              />
              <div className="rounded-xl overflow-hidden ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.24)] aspect-[4/3] bg-blush-soft">
                <StudioImage
                  src={STUDIO_IMAGES.studioAppointment}
                  alt="Inside the ZELYXAA NAILZ studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
