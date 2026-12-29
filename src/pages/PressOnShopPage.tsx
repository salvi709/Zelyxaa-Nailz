import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle, Ruler } from 'lucide-react';
import { ModalCloseButton, ModalDialog } from '../components/ModalDialog';
import { StudioImage } from '../components/StudioImage';
import {
  buildPressOnOrderMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import {
  AVAILABLE_LENGTHS,
  AVAILABLE_SHAPES,
  PRESS_ON_KIT_ITEMS,
  PRESS_ON_PRODUCTS,
  PRESS_ON_SIZES,
  SHOP_CATEGORIES,
  SIZING_CHART,
  type PressOnProduct,
  type ShopCategoryFilter,
} from '../data/studioData';

interface PressOnShopPageProps {
  initialProductId: string | null;
  onClearInitialProduct: () => void;
}

export function PressOnShopPage({
  initialProductId,
  onClearInitialProduct,
}: PressOnShopPageProps) {
  const [filter, setFilter] = useState<ShopCategoryFilter>('All');
  const [activeProduct, setActiveProduct] = useState<PressOnProduct | null>(null);
  const [selectedShape, setSelectedShape] = useState<string>('Almond');
  const [selectedLength, setSelectedLength] = useState<string>('Medium');
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [activeImageIndex, setActiveImageIndex] = useState<0 | 1>(0);
  const [highlightedSizeRow, setHighlightedSizeRow] = useState<string | null>(null);
  const [copiedOrder, setCopiedOrder] = useState(false);

  const openProduct = (product: PressOnProduct) => {
    setActiveProduct(product);
    setActiveImageIndex(0);
    setSelectedShape(product.defaultShape);
    setSelectedLength(product.defaultLength);
    setSelectedSize('M');
    setCopiedOrder(false);
  };

  useEffect(() => {
    if (!initialProductId) return;
    const match = PRESS_ON_PRODUCTS.find((p) => p.id === initialProductId);
    if (match) {
      openProduct(match);
    }
    onClearInitialProduct();
  }, [initialProductId, onClearInitialProduct]);

  const filteredProducts =
    filter === 'All'
      ? PRESS_ON_PRODUCTS
      : PRESS_ON_PRODUCTS.filter((p) => p.category === filter);

  const orderMessage = activeProduct
    ? buildPressOnOrderMessage({
        productName: activeProduct.name,
        shape: selectedShape,
        length: selectedLength,
        size: selectedSize,
        price: activeProduct.priceDisplay,
      })
    : '';

  const handleCopyOrder = async () => {
    if (!orderMessage) return;
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 2000);
    } catch {
      setCopiedOrder(false);
    }
  };

  const jumpToSizingGuide = () => {
    setActiveProduct(null);
    window.setTimeout(() => {
      document.getElementById('sizing-guide')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
  };

  return (
    <main className="flex-1 animate-fade-up">
      {/* Shop Header & Category Filters */}
      <section className="subpage-header-wash border-b border-blush/60">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pt-gutter-xl pb-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-2 w-fit">
                <span className="h-px w-6 bg-hot-pink" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-berry">
                  Ready-Made Sets
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-charcoal">
                Press-On Nail <em className="italic font-medium text-berry">Shop</em>
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                Salon-grade, reusable press-on sets hand-painted to order. Includes adhesive tabs, nail glue, buffer, and wooden cuticle stick.
              </p>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
              <span className="font-semibold text-berry">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'set' : 'sets'} · Sample pricing
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter press-on sets"
          >
            {SHOP_CATEGORIES.map((category) => {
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
                  {category === 'All' ? 'All Sets' : category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group rounded-xl bg-white border border-light-outline-variant overflow-hidden shadow-xs flex flex-col h-full transition-all hover:-translate-y-1 hover:border-hot-pink/70 hover:shadow-card-hover min-w-0"
              >
                <button
                  type="button"
                  onClick={() => openProduct(product)}
                  aria-label={`View ${product.name} details`}
                  className="aspect-[4/3] w-full overflow-hidden bg-blush-soft cursor-pointer block"
                >
                  <StudioImage
                    src={product.imagePrimary}
                    alt={product.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <h2 className="font-title text-title-lg text-charcoal group-hover:text-berry transition-colors">
                        {product.name}
                      </h2>
                      <span className="font-mono text-mono-md font-semibold text-berry tabular-nums shrink-0">
                        {product.priceDisplay}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                      {product.description}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant pt-1">
                      {product.shapeLength} · Sizes: {product.sizingSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProduct(product)}
                    className="btn-berry w-full py-2.5 px-gutter-md rounded-full font-label text-label-md cursor-pointer"
                  >
                    View Details &amp; Order
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Nail Sizing Guide Section */}
      <section
        id="sizing-guide"
        className="bg-gradient-to-br from-blush-soft via-cream to-lavender-soft border-t border-blush/60 py-section scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-berry">
              Perfect Fit
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Nail <em className="italic font-medium text-berry">Sizing Guide</em>
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Measuring your natural nails takes two minutes at home. Use soft measuring tape or clear Scotch tape across the widest part of each nail bed.
            </p>
            <ol className="flex flex-col gap-gutter-sm pt-gutter-xs font-body text-body-md text-charcoal">
              <li>
                <strong className="text-berry">1.</strong> Place clear tape horizontally across the widest part of your nail.
              </li>
              <li>
                <strong className="text-berry">2.</strong> Mark both side edges with a fine pen.
              </li>
              <li>
                <strong className="text-berry">3.</strong> Lay the tape flat against a millimeter ruler to read each width.
              </li>
            </ol>
          </div>

          <div className="lg:col-span-7 rounded-xl bg-white border border-blush/70 p-gutter-lg shadow-sm overflow-x-auto">
            <h3 className="font-title text-title-lg text-charcoal mb-gutter-md">
              Standard Preset Sizes (Thumb to Pinky in mm)
            </h3>
            <table className="w-full text-left border-collapse min-w-[440px]">
              <thead>
                <tr className="border-b border-blush/60">
                  <th className="py-2.5 pr-4 font-label text-label-md text-berry">
                    Size
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-md text-light-on-surface-variant">
                    Thumb
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-md text-light-on-surface-variant">
                    Index
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-md text-light-on-surface-variant">
                    Middle
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-md text-light-on-surface-variant">
                    Ring
                  </th>
                  <th className="py-2.5 pl-4 font-label text-label-md text-light-on-surface-variant">
                    Pinky
                  </th>
                </tr>
              </thead>
              <tbody className="font-mono text-mono-md tabular-nums text-charcoal">
                {SIZING_CHART.map((row, index) => {
                  const isHighlighted = highlightedSizeRow === row.size;
                  const isLast = index === SIZING_CHART.length - 1;
                  return (
                    <tr
                      key={row.size}
                      onClick={() =>
                        setHighlightedSizeRow((prev) =>
                          prev === row.size ? null : row.size
                        )
                      }
                      className={`${!isLast ? 'border-b border-light-outline-variant' : ''} cursor-pointer transition-colors ${
                        isHighlighted ? 'bg-blush/35' : 'hover:bg-blush-tint'
                      }`}
                    >
                      <td className="py-3 pr-4 font-title text-title-md text-berry">
                        {row.size}
                      </td>
                      <td className="py-3 px-4">{row.thumb}</td>
                      <td className="py-3 px-4">{row.index}</td>
                      <td className="py-3 px-4">{row.middle}</td>
                      <td className="py-3 px-4">{row.ring}</td>
                      <td className="py-3 pl-4">{row.pinky}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-md">
              Between sizes? Tap a row to highlight it, or select Custom Fit when ordering and send your measurements in WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ModalDialog
        open={activeProduct !== null}
        onClose={() => setActiveProduct(null)}
        ariaLabelledBy="prod-detail-title"
        className="max-w-4xl"
      >
        {activeProduct && (
          <div className="grid grid-cols-1 md:grid-cols-12 bg-white">
            {/* Image Gallery Left */}
            <div className="md:col-span-5 bg-blush-tint p-gutter-md flex flex-col gap-gutter-sm border-b md:border-b-0 md:border-r border-blush/50">
              <div className="aspect-[4/3] md:aspect-square rounded-lg overflow-hidden bg-blush-soft">
                <StudioImage
                  src={
                    activeImageIndex === 0
                      ? activeProduct.imagePrimary
                      : activeProduct.imageSecondary
                  }
                  alt={activeProduct.name}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setActiveImageIndex(0)}
                  aria-label="View design close-up"
                  className={`aspect-[4/3] rounded-md overflow-hidden border-2 cursor-pointer transition-colors ${
                    activeImageIndex === 0
                      ? 'border-hot-pink shadow-xs'
                      : 'border-light-outline-variant hover:border-blush'
                  }`}
                >
                  <StudioImage
                    src={activeProduct.imagePrimary}
                    alt={`${activeProduct.name} angle 1`}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImageIndex(1)}
                  aria-label="View packaging photo"
                  className={`aspect-[4/3] rounded-md overflow-hidden border-2 cursor-pointer transition-colors ${
                    activeImageIndex === 1
                      ? 'border-hot-pink shadow-xs'
                      : 'border-light-outline-variant hover:border-blush'
                  }`}
                >
                  <StudioImage
                    src={activeProduct.imageSecondary}
                    alt={`${activeProduct.name} packaging`}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </button>
              </div>
            </div>

            {/* Purchase Module Right */}
            <div className="md:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <span className="font-label text-label-md uppercase tracking-widest text-berry block mb-1">
                      {activeProduct.category}
                    </span>
                    <h2
                      id="prod-detail-title"
                      className="font-headline text-headline-md text-charcoal"
                    >
                      {activeProduct.name}
                    </h2>
                  </div>
                  <ModalCloseButton
                    onClick={() => setActiveProduct(null)}
                    label="Close product view"
                  />
                </div>

                <div className="flex items-baseline gap-gutter-sm">
                  <span className="font-mono text-title-lg font-semibold text-berry tabular-nums">
                    {activeProduct.priceDisplay}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Sample estimate · Prep kit included
                  </span>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {activeProduct.description}
                </p>

                {/* Shape Selector */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-charcoal">
                    Preferred Shape
                  </span>
                  <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Select nail shape">
                    {AVAILABLE_SHAPES.map((shape) => {
                      const active = selectedShape === shape;
                      return (
                        <button
                          key={shape}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedShape(shape)}
                          className={`px-3.5 py-1.5 rounded-full border font-label text-label-md whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                            active
                              ? 'bg-berry text-white border-berry shadow-sm'
                              : 'bg-white text-charcoal border-light-outline-variant hover:border-hot-pink hover:text-berry hover:bg-blush-soft/60'
                          }`}
                        >
                          {shape}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Length Selector */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-charcoal">
                    Preferred Length
                  </span>
                  <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Select nail length">
                    {AVAILABLE_LENGTHS.map((length) => {
                      const active = selectedLength === length;
                      return (
                        <button
                          key={length}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedLength(length)}
                          className={`px-3.5 py-1.5 rounded-full border font-label text-label-md whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                            active
                              ? 'bg-berry text-white border-berry shadow-sm'
                              : 'bg-white text-charcoal border-light-outline-variant hover:border-hot-pink hover:text-berry hover:bg-blush-soft/60'
                          }`}
                        >
                          {length}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-charcoal">
                      Select Size
                    </span>
                    <button
                      type="button"
                      onClick={jumpToSizingGuide}
                      className="inline-flex items-center gap-1 font-body text-label-sm font-normal text-berry hover:text-hot-pink-deep transition-colors cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sizing guide</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Select nail size">
                    {PRESS_ON_SIZES.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedSize(size)}
                          className={`px-3.5 py-1.5 rounded-full border font-label text-label-md whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                            active
                              ? 'bg-berry text-white border-berry shadow-sm'
                              : 'bg-white text-charcoal border-light-outline-variant hover:border-hot-pink hover:text-berry hover:bg-blush-soft/60'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* What's Included */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-gutter-sm border-t border-light-outline-variant">
                  {PRESS_ON_KIT_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 font-body text-label-sm font-normal text-light-on-surface-variant"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-hot-pink-deep shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-gutter-sm pt-1">
                <a
                  href={buildWhatsAppUrl(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm flex-1 py-3 px-gutter-md rounded-full bg-whatsapp text-white font-label text-label-lg shadow-sm hover:bg-[#136537] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="inline-flex items-center justify-center gap-gutter-xs py-3 px-gutter-md rounded-full border border-blush bg-white text-berry font-label text-label-md hover:bg-blush-soft hover:border-hot-pink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedOrder ? (
                    <>
                      <Check className="w-4 h-4 text-success" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </main>
  );
}
