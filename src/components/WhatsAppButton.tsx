import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import type { RouteId } from '../data/studioData';

interface WhatsAppButtonProps {
  activeRoute: RouteId;
}

const CONTEXT_MESSAGES: Record<RouteId, string> = {
  home: "Hi! I'd love to enquire about a nail art appointment or press-on nail set from ZELYXAA NAILZ.",
  gallery: "Hi! I'm browsing your Nail Art Gallery and would love to enquire about a design.",
  shop: "Hi! I'm interested in ordering a ready-made press-on nail set. Please share availability and details.",
  'custom-orders': "Hi! I would like to request a customised press-on nail set. Please share how we can get started.",
  appointments: "Hi! I would like to book a nail appointment. Please share availability and pricing.",
  about: "Hi! I'd love to connect with ZELYXAA NAILZ about your nail services.",
};

export function WhatsAppButton({ activeRoute }: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(CONTEXT_MESSAGES[activeRoute]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ZELYXAA NAILZ on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-gutter-sm min-w-[48px] min-h-[48px] px-3.5 sm:px-gutter-lg py-3 sm:py-3.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg ring-2 ring-white/80 shadow-[0_10px_26px_-6px_rgba(24,122,68,0.55)] transition-all hover:scale-105 hover:bg-[#136537]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
