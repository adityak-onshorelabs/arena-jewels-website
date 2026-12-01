import { siteConfig } from '@/config/site.config';
import type { Piece } from '@/content/types';

/** The number every link uses (test number until handover). */
export function activeWhatsAppNumber(): string {
  const { whatsapp } = siteConfig;
  return whatsapp.useTest ? whatsapp.test.e164 : whatsapp.business.e164;
}

/** Returns https://wa.me/<number>?text=<encoded message>. */
export function buildWhatsAppLink(message: string, number: string = activeWhatsAppNumber()): string {
  const clean = message
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .trim();
  return `https://wa.me/${number}?text=${encodeURIComponent(clean)}`;
}

/** Normalises an Indian mobile number to "+91 XXXXX XXXXX", or returns null if invalid. */
export function normaliseIndianMobile(input: string): string | null {
  let digits = input.replace(/[\s\-()]/g, '');
  if (digits.startsWith('+91')) digits = digits.slice(3);
  else if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return null;
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export const whatsappMessages = {
  general: 'Hello Arena Jewels, I would like to know more about your bespoke jewellery.',
  hero: 'Hello Arena Jewels, I would like to begin a bespoke piece. Could you help me get started?',
  closing: 'Hello Arena Jewels, I have a piece in mind and would like you to draw it for me.',
  piece: (piece: Pick<Piece, 'name' | 'code' | 'slug'>) =>
    `Hello Arena Jewels, I am interested in the ${piece.name} (${piece.code}). Could you share more details? ${siteConfig.siteUrl}/collections/${piece.slug}`,
  visitForm: (a: { name: string; mobile: string; idea: string }) =>
    `Hello Arena Jewels,\nName: ${a.name.trim()}\nMobile: ${normaliseIndianMobile(a.mobile) ?? a.mobile.trim()}\nI would like you to create: ${a.idea.trim()}`,
};

export const links = {
  general: () => buildWhatsAppLink(whatsappMessages.general),
  hero: () => buildWhatsAppLink(whatsappMessages.hero),
  closing: () => buildWhatsAppLink(whatsappMessages.closing),
  piece: (p: Pick<Piece, 'name' | 'code' | 'slug'>) => buildWhatsAppLink(whatsappMessages.piece(p)),
};

export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.mapsQuery)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address.mapsEmbedQuery)}&z=17&output=embed`;
