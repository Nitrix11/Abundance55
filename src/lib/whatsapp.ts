export const WHATSAPP_NUMBER = "263719450765";
export const CONTACT_EMAIL = "solutions.abundance@gmail.com";
export const CONTACT_PHONE = "+263 719 450 765";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
