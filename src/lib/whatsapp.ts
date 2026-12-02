import { siteConfig, whatsappNumber } from "@/config/site.config";

export const messages = {
  general: "Hello Arena Jewels, I would like to know more about your bespoke jewellery.",
  begin: "Hello Arena Jewels, I would like to begin a bespoke piece. Could you help me get started?",
  closing: "Hello Arena Jewels, I have a piece in mind and would like you to draw it for me.",
  piece: (name: string, code: string, slug: string) =>
    `Hello Arena Jewels, I am interested in the ${name} (${code}). Could you share more details? ${siteConfig.siteUrl}/collections/${slug}`,
  visit: (name: string, mobile: string, idea: string) =>
    `Hello Arena Jewels,\nName: ${name}\nMobile: ${mobile}\nI would like you to create: ${idea}`,
};

export function waLink(text: string) {
  return `https://wa.me/${whatsappNumber().e164}?text=${encodeURIComponent(text)}`;
}

/** Accepts Indian mobiles with or without +91 and spaces; returns "+91 XXXXX XXXXX" or null. */
export function normaliseMobile(input: string): string | null {
  let d = input.replace(/[^\d]/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (!/^[6-9]\d{9}$/.test(d)) return null;
  return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
}
