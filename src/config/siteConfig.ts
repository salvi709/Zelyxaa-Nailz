/**
 * Central site & contact configuration for ZELYXAA NAILZ.
 * Replace the placeholder values below with your actual business details
 * before deploying publicly.
 */
export const SITE_CONFIG = {
  brandName: 'ZELYXAA NAILZ',
  // Placeholder WhatsApp number (digits only, include country code, no "+" or spaces).
  // Example: '15551234567' or '919876543210'
  whatsappNumber: '15550192834',
  // Clearly marked placeholder contact details shown in footer & info areas
  phoneDisplay: '+1 (555) 019-2834 (Placeholder)',
  email: 'hello@zelyxaanailz.example',
  address: 'Studio Address Placeholder — Update Before Launch',
  hours: 'Tue – Sun: 10:00 AM – 7:00 PM (Sample Hours)',
  instagramHandle: '@zelyxaa.nailz',
  instagramUrl: 'https://instagram.com',
  isPlaceholderContact: true,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface AppointmentMessageInput {
  service: string;
  date?: string;
  time?: string;
  design?: string;
  name?: string;
  phone?: string;
}

export function buildAppointmentMessage({
  service,
  date,
  time,
  design,
  name,
  phone,
}: AppointmentMessageInput): string {
  const base = `Hi! I would like to book a nail appointment. I am interested in ${service}. Please share availability and pricing.`;
  const details = [
    date ? `Preferred date: ${date}` : 'Preferred date: Flexible',
    time ? `Preferred time: ${time}` : null,
    design?.trim() ? `Design idea: ${design.trim()}` : null,
    name?.trim() ? `Name: ${name.trim()}` : null,
    phone?.trim() ? `Phone: ${phone.trim()}` : null,
  ].filter(Boolean);

  return `${base}\n\n${details.join('\n')}`;
}

export interface PressOnOrderMessageInput {
  productName: string;
  shape: string;
  length: string;
  size?: string;
  price?: string;
}

export function buildPressOnOrderMessage({
  productName,
  shape,
  length,
  size,
  price,
}: PressOnOrderMessageInput): string {
  const priceText = price ? ` (${price})` : '';
  const sizeText = size ? ` and size is ${size}` : '';
  return `Hi! I am interested in ordering ${productName}${priceText}. My preferred shape is ${shape}, length is ${length}${sizeText}. Please share the details.`;
}

export interface CustomOrderMessageInput {
  shape: string;
  length: string;
  colour: string;
  design: string;
  budget: string;
  notes?: string;
}

export function buildCustomOrderMessage({
  shape,
  length,
  colour,
  design,
  budget,
  notes,
}: CustomOrderMessageInput): string {
  const preferences = [design, colour, `estimated budget ${budget}`].join(', ');
  const notesLine = notes?.trim() ? `\nNotes: ${notes.trim()}` : '';
  return `Hi! I would like to request a customised press-on nail set. My preferred shape is ${shape}, length is ${length} and design preference is ${preferences}.${notesLine}\n(I will share my inspiration photos here!)`;
}

export interface GalleryEnquiryMessageInput {
  title: string;
  category: string;
  priceLabel?: string;
}

export function buildGalleryEnquiryMessage({
  title,
  category,
  priceLabel,
}: GalleryEnquiryMessageInput): string {
  const priceNote = priceLabel ? ` (${priceLabel})` : '';
  return `Hi! I saw the "${title}" ${category} nail design${priceNote} in your gallery and would love to enquire about booking it or ordering it as a press-on set. Please share availability and details.`;
}
