/**
 * Centralised WhatsApp Click-to-Chat Configuration.
 * Maintain the business WhatsApp number in this single file.
 */
export const WHATSAPP_CONFIG = {
  /** Digits only (country code + number): +91 63723 02910 */
  numberDigits: '916372302910',
  displayNumber: '+91 63723 02910',
  isConfigured: true,
  defaultGreeting:
    'Hello SP Collections! I would like to enquire about custom tailoring and your designer collections.',
};

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message?.trim() || WHATSAPP_CONFIG.defaultGreeting);
  return `https://wa.me/${WHATSAPP_CONFIG.numberDigits}?text=${text}`;
}

export function buildProductWhatsAppMessage(productName: string, productUrl?: string): string {
  const urlPart = productUrl ? ` (${productUrl})` : '';
  return `Hello SP Collections! I am interested in the ${productName}${urlPart}. Please share more details.`;
}

export function buildServiceWhatsAppMessage(serviceName: string): string {
  return `Hello SP Collections! I would like to enquire about your "${serviceName}" service. Please share consultation availability and details.`;
}

export function buildCustomOrderWhatsAppMessage(notes?: string): string {
  if (notes?.trim()) {
    return `Hello SP Collections! I would like to start a custom tailoring order. Preferences: ${notes.trim()}`;
  }
  return 'Hello SP Collections! I would like to start a custom tailoring order and discuss design, fabric, and measurements.';
}
