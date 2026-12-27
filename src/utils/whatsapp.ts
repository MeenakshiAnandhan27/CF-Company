import { businessConfig } from '../data/businessConfig.ts';

/**
 * Business WhatsApp number (digits only, with country code), taken from
 * businessConfig so there is a single source of truth (+91 76678 12172).
 */
export const WHATSAPP_NUMBER_RAW = businessConfig.whatsappPlaceholder.replace(/\D/g, '');

/** Build a wa.me link with a prefilled message. */
export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(text)}`;
}

/**
 * Open an external channel (WhatsApp / Gmail) immediately, inside the click
 * handler, so popup blockers allow it and a slow or failing API can never
 * gate the enquiry. If the popup is still blocked, fall back to same-tab
 * navigation so the channel always opens.
 */
export function openExternalChannel(url: string): void {
  const win = window.open(url, '_blank');
  if (win) {
    try {
      win.opener = null;
    } catch {
      // Cross-origin handle; nothing to do.
    }
    return;
  }
  window.location.href = url;
}
