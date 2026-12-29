import { useState } from 'react';
import {
  Check,
  Copy,
  Image as ImageIcon,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { StudioImage } from '../components/StudioImage';
import {
  buildCustomOrderMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import {
  CUSTOM_BUILDER_OPTIONS,
  CUSTOM_INSPIRATIONS,
  STUDIO_IMAGES,
} from '../data/studioData';

interface BuilderState {
  shape: string;
  length: string;
  colour: string;
  design: string;
  budget: string;
  notes: string;
}

const DEFAULT_BUILDER_STATE: BuilderState = {
  shape: 'Almond',
  length: 'Medium',
  colour: 'Soft Blush Pink',
  design: '3D Floral',
  budget: '$60 – $80',
  notes: '',
};

export function CustomOrdersPage() {
  const [state, setState] = useState<BuilderState>(DEFAULT_BUILDER_STATE);
  const [copied, setCopied] = useState(false);

  const summaryText = buildCustomOrderMessage({
    shape: state.shape,
    length: state.length,
    colour: state.colour,
    design: state.design,
    budget: state.budget,
    notes: state.notes,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const applyPreset = (preset: Omit<BuilderState, 'notes'>) => {
    setState((prev) => ({ ...prev, ...preset }));
    document.getElementById('custom-order-builder')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleReset = () => {
    setState(DEFAULT_BUILDER_STATE);
  };

  const renderGroup = (
    label: string,
    key: Exclude<keyof BuilderState, 'notes'>,
    options: readonly string[],
    isMono = false
  ) => (
    <div className="flex flex-col gap-gutter-sm">
      <span className="font-label text-label-lg text-charcoal">{label}</span>
      <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label={label}>
        {options.map((opt) => {
          const active = state[key] === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => setState((prev) => ({ ...prev, [key]: opt }))}
              className={`px-gutter-md py-2 rounded-full border whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isMono ? 'font-mono text-mono-md tabular-nums' : 'font-label text-label-md'
              } ${
                active
                  ? 'bg-berry text-white border-berry shadow-sm'
                  : 'bg-cream text-charcoal border-light-outline-variant hover:border-hot-pink hover:text-berry hover:bg-blush-soft/60'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <main className="flex-1 animate-fade-up">
      {/* Visual Introduction */}
      <section className="hero-editorial-wash border-b border-blush/60">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pt-gutter-xl pb-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md min-w-0">
              <div className="inline-flex items-center gap-2 w-fit">
                <span className="h-px w-6 bg-hot-pink" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-berry">
                  Bespoke Press-Ons
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-lg text-charcoal text-balance">
                Your Pinterest Board,{' '}
                <em className="italic font-medium text-berry">Hand-Painted to Fit.</em>
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Select your preferred shape, length, colours, and design direction below. Once you click Send Custom Enquiry on WhatsApp, your preferences pre-fill automatically so you can attach your inspiration photos directly in chat.
              </p>
            </div>
            <div className="lg:col-span-6 relative isolate">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 -z-10 translate-x-2 translate-y-2 rounded-xl bg-blush/45 border border-blush/70"
              />
              <div className="rounded-xl overflow-hidden ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.28)] aspect-[4/3] bg-blush-soft">
                <StudioImage
                  src={STUDIO_IMAGES.pressonSetBox}
                  alt="Customised luxury press-on nail set in velvet box"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Examples of Customised Nail Designs */}
      <section className="bg-white py-section border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-berry">
                Past Commissions
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Custom Set <em className="italic font-medium text-berry">Inspiration</em>
              </h2>
            </div>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Tap any card to pre-fill the builder below
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {CUSTOM_INSPIRATIONS.map((inspo) => (
              <button
                key={inspo.id}
                type="button"
                onClick={() => applyPreset(inspo.preset)}
                className="group text-left rounded-xl bg-white border border-light-outline-variant overflow-hidden shadow-xs flex flex-col h-full transition-all hover:-translate-y-1 hover:border-hot-pink/70 hover:shadow-card-hover cursor-pointer min-w-0"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-blush-soft">
                  <StudioImage
                    src={inspo.image}
                    alt={inspo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-charcoal group-hover:text-berry transition-colors">
                    {inspo.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {inspo.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order Builder Form */}
      <section className="bg-cream">
        <div
          id="custom-order-builder"
          className="max-w-4xl mx-auto px-gutter-md md:px-gutter-xl py-section scroll-mt-20"
        >
          <div className="rounded-xl bg-white border border-blush/70 p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-xl">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md border-b border-blush/60 pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-charcoal">
                  Build Your Custom Order <em className="italic font-medium text-berry">Enquiry</em>
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Reference photos are shared directly on WhatsApp after you submit your preferences below.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-berry hover:text-hot-pink-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer pt-1"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-lg">
              {renderGroup('1. Nail Shape', 'shape', CUSTOM_BUILDER_OPTIONS.shape)}
              {renderGroup('2. Length', 'length', CUSTOM_BUILDER_OPTIONS.length)}
              {renderGroup('3. Colour Palette', 'colour', CUSTOM_BUILDER_OPTIONS.colour)}
              {renderGroup('4. Design Style', 'design', CUSTOM_BUILDER_OPTIONS.design)}
              {renderGroup('5. Estimated Budget (Sample)', 'budget', CUSTOM_BUILDER_OPTIONS.budget, true)}

              {/* Additional Instructions */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-charcoal">
                  6. Additional Notes &amp; Outfit / Event Details
                </span>
                <textarea
                  rows={3}
                  value={state.notes}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="Tell us about your event date, nail size (if known), or charms you'd love..."
                  className="w-full rounded-md bg-cream border border-light-outline-variant p-gutter-md font-body text-body-md text-charcoal placeholder:text-light-on-surface-variant focus:border-hot-pink focus:outline-none focus:ring-2 focus:ring-hot-pink/25"
                />
              </label>

              {/* Live WhatsApp Message Preview */}
              <div className="rounded-lg bg-lavender-soft/65 border border-lavender/70 p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-secondary">
                  Message Preview
                </span>
                <p className="font-body text-body-md text-charcoal whitespace-pre-line break-words">
                  {summaryText}
                </p>
              </div>

              {/* Note on Reference Images */}
              <div className="rounded-lg bg-blush-soft border border-blush/70 p-gutter-md flex items-start gap-gutter-sm">
                <ImageIcon
                  className="w-5 h-5 text-berry mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <p className="font-body text-body-md text-charcoal">
                  <strong className="text-berry">Have inspo screenshots?</strong> Send them directly in our WhatsApp chat right after tapping the button below!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <a
                  href={buildWhatsAppUrl(summaryText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm flex-1 py-3.5 px-gutter-lg rounded-full bg-whatsapp text-white font-label text-label-lg shadow-sm hover:bg-[#136537] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Custom Enquiry on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-gutter-xs py-3.5 px-gutter-lg rounded-full border border-blush bg-white text-berry font-label text-label-md hover:bg-blush-soft hover:border-hot-pink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-success" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
