import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
} from 'lucide-react';
import { StudioImage } from '../components/StudioImage';
import {
  buildAppointmentMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { STUDIO_IMAGES, STUDIO_SERVICES } from '../data/studioData';

interface AppointmentsPageProps {
  prefilledDesign: string | null;
  onClearPrefilledDesign: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

const TIME_SLOTS = ['10:30 AM', '12:30 PM', '3:00 PM', '5:00 PM'] as const;

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentsPage({
  prefilledDesign,
  onClearPrefilledDesign,
}: AppointmentsPageProps) {
  const [service, setService] = useState<string>(STUDIO_SERVICES[0].optionValue);
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>(TIME_SLOTS[0]);
  const [design, setDesign] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isReady, setIsReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const todayIso = getTodayIso();

  useEffect(() => {
    if (!prefilledDesign) return;
    setDesign(prefilledDesign);
    setIsReady(false);
    onClearPrefilledDesign();
  }, [prefilledDesign, onClearPrefilledDesign]);

  const messageText = buildAppointmentMessage({
    service,
    date,
    time,
    design,
    name,
    phone,
  });

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid WhatsApp or phone number (7–15 digits).';
    }
    if (date && date < todayIso) {
      nextErrors.date = 'Please choose today or a future date, or leave blank if flexible.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setIsReady(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="flex-1 animate-fade-up">
      {/* Page Header */}
      <section className="subpage-header-wash border-b border-blush/60">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md min-w-0">
              <div className="inline-flex items-center gap-2 w-fit">
                <span className="h-px w-6 bg-hot-pink" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-berry">
                  Studio Appointments
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-lg text-charcoal text-balance">
                Request Your <em className="italic font-medium text-berry">Studio Session</em>
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Select your preferred service, date, and time below. After reviewing your details, send your booking request on WhatsApp and we will confirm availability promptly.
              </p>
            </div>
            <div className="lg:col-span-6 relative isolate">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 -z-10 translate-x-2 translate-y-2 rounded-xl bg-lavender/45 border border-lavender/70"
              />
              <div className="rounded-xl overflow-hidden ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(135,59,101,0.26)] aspect-[4/3] bg-blush-soft">
                <StudioImage
                  src={STUDIO_IMAGES.studioAppointment}
                  alt="ZELYXAA NAILZ private sunlit studio"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Menu & Booking Form */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Available Nail Services */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md min-w-0">
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-charcoal">
                Available <em className="italic font-medium text-berry">Services</em>
              </h2>
              <span className="font-body text-label-sm font-normal text-light-on-surface-variant">
                Sample pricing
              </span>
            </div>
            <div className="flex flex-col gap-gutter-md">
              {STUDIO_SERVICES.map((svc) => {
                const selected = service === svc.optionValue;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setService(svc.optionValue);
                      setIsReady(false);
                    }}
                    className={`text-left rounded-xl border p-gutter-lg flex flex-col gap-gutter-xs transition-all cursor-pointer ${
                      selected
                        ? 'bg-blush-soft border-hot-pink shadow-sm'
                        : 'bg-white border-light-outline-variant hover:border-blush hover:bg-blush-tint/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-gutter-sm w-full">
                      <h3 className="font-title text-title-lg text-charcoal">
                        {svc.name}
                      </h3>
                      <span className="font-mono text-mono-md font-semibold text-berry tabular-nums shrink-0">
                        {svc.price}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {svc.description}
                    </p>
                    {selected && (
                      <span className="inline-flex items-center gap-1 font-label text-label-sm text-berry pt-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-hot-pink-deep" aria-hidden="true" />
                        Selected for your request
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Booking Request Form or Ready Summary */}
          <div className="lg:col-span-7 rounded-xl bg-white border border-blush/70 p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg min-w-0">
            {isReady ? (
              <div className="flex flex-col gap-gutter-lg animate-fade-up">
                <div className="flex items-start gap-gutter-sm border-b border-blush/60 pb-gutter-md">
                  <CheckCircle2
                    className="w-6 h-6 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h2 className="font-headline text-headline-md text-charcoal">
                      Your Request Is Ready to Send
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Tap the WhatsApp button below to open your pre-filled booking message. Appointments are confirmed once availability is verified.
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-lavender-soft/65 border border-lavender/70 p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-secondary">
                    Booking Message Preview
                  </span>
                  <p className="font-body text-body-md text-charcoal whitespace-pre-line break-words">
                    {messageText}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-gutter-sm">
                  <a
                    href={buildWhatsAppUrl(messageText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-sm flex-1 py-3.5 px-gutter-lg rounded-full bg-whatsapp text-white font-label text-label-lg shadow-sm hover:bg-[#136537] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Open WhatsApp to Send</span>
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
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsReady(false)}
                  className="font-label text-label-md text-berry hover:text-hot-pink-deep hover:underline w-fit cursor-pointer"
                >
                  Edit booking request
                </button>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-gutter-xs border-b border-blush/60 pb-gutter-md">
                  <h2 className="font-headline text-headline-md text-charcoal">
                    Booking Request Details
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    This is a booking request — appointments are confirmed once availability is verified on WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-charcoal">
                      Select Service
                    </span>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-md bg-cream border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-charcoal focus:border-hot-pink focus:outline-none focus:ring-2 focus:ring-hot-pink/25"
                    >
                      {STUDIO_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.optionValue}>
                          {svc.optionValue}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-charcoal">
                        Preferred Date (Optional)
                      </span>
                      <input
                        type="date"
                        min={todayIso}
                        value={date}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'book-date-error' : undefined}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        className={`w-full rounded-md bg-cream border px-gutter-md py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:ring-2 ${
                          errors.date
                            ? 'border-light-error focus:border-light-error focus:ring-light-error/25'
                            : 'border-light-outline-variant focus:border-hot-pink focus:ring-hot-pink/25'
                        }`}
                      />
                      {errors.date && (
                        <span
                          id="book-date-error"
                          className="inline-flex items-center gap-1 font-body text-label-sm font-normal text-light-error"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.date}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-charcoal">
                        Preferred Time
                      </span>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full rounded-md bg-cream border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-charcoal focus:border-hot-pink focus:outline-none focus:ring-2 focus:ring-hot-pink/25"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-charcoal">
                      Design Preference
                    </span>
                    <input
                      type="text"
                      value={design}
                      onChange={(e) => setDesign(e.target.value)}
                      placeholder="e.g. Rose Glazed Chrome, Micro French, or 3D Floral"
                      className="w-full rounded-md bg-cream border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-on-surface-variant focus:border-hot-pink focus:outline-none focus:ring-2 focus:ring-hot-pink/25"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-charcoal">
                        Your Name *
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'book-name-error' : undefined}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Maya Patel"
                        className={`w-full rounded-md bg-cream border px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-light-error focus:border-light-error focus:ring-light-error/25'
                            : 'border-light-outline-variant focus:border-hot-pink focus:ring-hot-pink/25'
                        }`}
                      />
                      {errors.name && (
                        <span
                          id="book-name-error"
                          className="inline-flex items-center gap-1 font-body text-label-sm font-normal text-light-error"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </span>
                      )}
                    </label>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-charcoal">
                        WhatsApp / Phone Number *
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'book-phone-error' : undefined}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+1 (555) 234-5678"
                        className={`w-full rounded-md bg-cream border px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-light-error focus:border-light-error focus:ring-light-error/25'
                            : 'border-light-outline-variant focus:border-hot-pink focus:ring-hot-pink/25'
                        }`}
                      />
                      {errors.phone && (
                        <span
                          id="book-phone-error"
                          className="inline-flex items-center gap-1 font-body text-label-sm font-normal text-light-error"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </span>
                      )}
                    </label>
                  </div>

                  <div className="mt-gutter-sm flex flex-col sm:flex-row gap-gutter-sm">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-gutter-sm flex-1 py-3.5 px-gutter-lg rounded-full bg-whatsapp text-white font-label text-label-lg shadow-sm hover:bg-[#136537] transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Review &amp; Request on WhatsApp</span>
                    </button>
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
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
