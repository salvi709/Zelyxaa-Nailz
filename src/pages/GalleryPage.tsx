import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ModalCloseButton, ModalDialog } from '../components/ModalDialog';
import { StudioImage } from '../components/StudioImage';
import {
  buildGalleryEnquiryMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategoryFilter,
  type GalleryItem,
} from '../data/studioData';

interface GalleryPageProps {
  initialDesignId: string | null;
  onClearInitialDesign: () => void;
  onBookWithDesign: (designTitle: string) => void;
}

export function GalleryPage({
  initialDesignId,
  onClearInitialDesign,
  onBookWithDesign,
}: GalleryPageProps) {
  const [filter, setFilter] = useState<GalleryCategoryFilter>('All');
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!initialDesignId) return;
    const match = GALLERY_ITEMS.find((item) => item.id === initialDesignId);
    if (match) {
      setSelectedItem(match);
    }
    onClearInitialDesign();
  }, [initialDesignId, onClearInitialDesign]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return GALLERY_ITEMS.filter((item) => {
      const matchesCategory = filter === 'All' || item.category === filter;
      const matchesQuery =
        !normalized ||
        item.title.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  const activeIndex = selectedItem
    ? filteredItems.findIndex((i) => i.id === selectedItem.id)
    : -1;

  const navigateModal = useCallback(
    (direction: -1 | 1) => {
      if (filteredItems.length <= 1) return;
      const list = activeIndex >= 0 ? filteredItems : GALLERY_ITEMS;
      const currentIdx = list.findIndex((i) => i.id === selectedItem?.id);
      if (currentIdx < 0) return;
      const nextIdx = (currentIdx + direction + list.length) % list.length;
      setSelectedItem(list[nextIdx]);
    },
    [activeIndex, filteredItems, selectedItem]
  );

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigateModal(-1);
      if (e.key === 'ArrowRight') navigateModal(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem, navigateModal]);

  const resetFilters = () => {
    setFilter('All');
    setQuery('');
  };

  return (
    <main className="flex-1 animate-fade-up">
      {/* Editorial Page Header */}
      <section className="subpage-header-wash border-b border-blush/60">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-2 w-fit">
                <span className="h-px w-6 bg-hot-pink" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-berry">
                  Nail Lookbook
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-charcoal">
                Nail Art <em className="italic font-medium text-berry">Gallery</em>
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                Tap any design to inspect full details, sample pricing, and enquire directly on WhatsApp for a studio booking or custom press-on set.
              </p>
            </div>

            {/* Search input */}
            <label className="relative w-full lg:w-72 shrink-0">
              <span className="sr-only">Search nail designs</span>
              <Search
                className="w-4 h-4 text-berry/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search styles (e.g. pearl, floral)..."
                className="w-full rounded-full bg-white border border-light-outline-variant pl-10 pr-9 py-2.5 font-body text-body-md text-charcoal placeholder:text-light-on-surface-variant shadow-xs focus:border-hot-pink focus:outline-none focus:ring-2 focus:ring-hot-pink/25"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center rounded-full text-light-on-surface-variant hover:text-berry hover:bg-blush-soft cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </label>
          </div>

          {/* Category Filters & Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filter nail designs by style"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const active = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(category)}
                    className={`px-gutter-md py-2 rounded-full border font-label text-label-md whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      active
                        ? 'bg-berry text-white border-berry shadow-sm'
                        : 'bg-white text-charcoal border-light-outline-variant hover:border-hot-pink hover:text-berry hover:bg-blush-soft/60'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
              <span className="font-semibold text-berry">{filteredItems.length}</span>{' '}
              {filteredItems.length === 1 ? 'design' : 'designs'} ·{' '}
              {filter === 'All' ? 'All styles' : filter}
            </p>
          </div>
        </div>
      </section>

      {/* Responsive Photography Grid or Empty State */}
      <section className="bg-white">
        <div
          className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl"
          aria-label="Nail art designs"
        >
          {filteredItems.length === 0 ? (
            <div className="rounded-xl bg-blush-tint border border-blush/70 py-16 px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border border-blush text-berry shadow-xs">
                <Sparkles className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1 max-w-md">
                <h2 className="font-headline text-headline-sm text-charcoal">
                  No matching designs found
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Try clearing your search or choosing another nail style category to explore the full lookbook.
                </p>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-berry px-gutter-xl py-2.5 rounded-full font-label text-label-md cursor-pointer"
              >
                Show All Designs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group text-left rounded-xl bg-white border border-light-outline-variant overflow-hidden shadow-xs transition-all hover:-translate-y-1 hover:border-hot-pink/70 hover:shadow-card-hover flex flex-col h-full cursor-pointer min-w-0"
                >
                  <div className="w-full aspect-[3/4] overflow-hidden bg-blush-soft">
                    <StudioImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 sm:p-gutter-md flex flex-col gap-gutter-xs flex-1 justify-between">
                    <h2 className="font-title text-title-md text-charcoal group-hover:text-berry transition-colors leading-snug">
                      {item.title}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {item.category} · <span className="text-berry font-medium">{item.priceLabel}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Design Detail Modal */}
      <ModalDialog
        open={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        ariaLabelledBy="gallery-detail-title"
        className="max-w-2xl"
      >
        {selectedItem && (
          <div className="grid grid-cols-1 md:grid-cols-2 bg-white">
            <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[420px] bg-blush-soft overflow-hidden">
              <StudioImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              {filteredItems.length > 1 && (
                <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    onClick={() => navigateModal(-1)}
                    aria-label="Previous design"
                    className="pointer-events-auto inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 text-charcoal border border-blush shadow-sm hover:bg-blush-soft hover:text-berry transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModal(1)}
                    aria-label="Next design"
                    className="pointer-events-auto inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 text-charcoal border border-blush shadow-sm hover:bg-blush-soft hover:text-berry transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <span className="font-label text-label-md uppercase tracking-widest text-berry pt-1.5">
                    {selectedItem.category}
                  </span>
                  <ModalCloseButton
                    onClick={() => setSelectedItem(null)}
                    label="Close design details"
                  />
                </div>
                <h2
                  id="gallery-detail-title"
                  className="font-headline text-headline-md text-charcoal"
                >
                  {selectedItem.title}
                </h2>
                <p className="font-mono text-mono-md font-semibold text-berry tabular-nums">
                  {selectedItem.priceLabel}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {selectedItem.description}
                </p>
                <p className="font-body text-label-sm font-normal text-light-on-surface-variant/85 pt-1">
                  Available as an in-studio gel appointment or custom press-on set.
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
                <a
                  href={buildWhatsAppUrl(
                    buildGalleryEnquiryMessage({
                      title: selectedItem.title,
                      category: selectedItem.category,
                      priceLabel: selectedItem.priceLabel,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm w-full py-3 rounded-full bg-whatsapp text-white font-label text-label-lg shadow-sm hover:bg-[#136537] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedItem.title;
                    setSelectedItem(null);
                    onBookWithDesign(title);
                  }}
                  className="inline-flex items-center justify-center w-full py-2.5 rounded-full border border-blush bg-white font-label text-label-md text-berry hover:bg-blush-soft hover:border-hot-pink transition-colors cursor-pointer"
                >
                  Book Studio Appointment
                </button>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </main>
  );
}
