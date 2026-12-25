// Background booking alert sender using Google Apps Script Web App (no bot token or chat ID in frontend)
const TELEGRAM_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxBDHewoXBl5zNL2yv-HkorRyBMlh0WJOgXYCfWd0yFajrx9UQJcjErn2INArg5CDcVFQ/exec';

export interface BookingAlertPayload {
  id: string;
  customerName: string;
  phone: string;
  area: string;
  address: string;
  services: string;
  preferredDateTime: string;
  subtotal: number;
}

/**
 * Fires a non-blocking POST request to the Google Apps Script Web App URL
 * so the owner gets an instant free Telegram alert.
 * Never throws and never delays or blocks customer booking confirmation.
 */
export function sendTelegramBookingAlert(payload: BookingAlertPayload): void {
  try {
    if (!TELEGRAM_WEBHOOK_URL || typeof fetch === 'undefined') return;

    fetch(TELEGRAM_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      keepalive: true,
      body: JSON.stringify(payload),
    }).catch((err) => {
      console.warn('Telegram alert background call failed (non-critical):', err);
    });
  } catch (err) {
    console.warn('Telegram alert dispatch skipped (non-critical):', err);
  }
}
