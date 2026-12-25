// Background alert sender using Google Apps Script Web App (no bot token or chat ID in frontend)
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

export interface TechnicianApplicationAlertPayload {
  id: string;
  name: string;
  phone: string;
  area: string;
  experience: string;
  qualification: string;
  services: string[];
}

function postWebhookBackground(body: Record<string, unknown>, label: string): void {
  try {
    if (!TELEGRAM_WEBHOOK_URL || typeof fetch === 'undefined') return;

    fetch(TELEGRAM_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      keepalive: true,
      body: JSON.stringify(body),
    }).catch((err) => {
      console.warn(`${label} background call failed (non-critical):`, err);
    });
  } catch (err) {
    console.warn(`${label} dispatch skipped (non-critical):`, err);
  }
}

/**
 * Fires a non-blocking POST request to the Google Apps Script Web App URL
 * so the owner gets an instant free Telegram alert for new bookings.
 * Never throws and never delays or blocks customer booking confirmation.
 */
export function sendTelegramBookingAlert(payload: BookingAlertPayload): void {
  postWebhookBackground({ ...payload }, 'Telegram booking alert');
}

/**
 * Fires a non-blocking POST request to the same Google Apps Script Web App URL
 * when a technician submits an application on /careers.
 * Uses compatible fields so existing Apps Script formats notify cleanly.
 */
export function sendTelegramApplicationAlert(payload: TechnicianApplicationAlertPayload): void {
  postWebhookBackground(
    {
      type: 'technician_application',
      id: `APP-${payload.id.slice(-6).toUpperCase()}`,
      customerName: `[Technician Application] ${payload.name}`,
      phone: payload.phone,
      area: payload.area,
      address: `Exp: ${payload.experience} yrs | Edu: ${payload.qualification}`,
      services: payload.services.join(', '),
      preferredDateTime: 'New /careers Registration',
      subtotal: 0,
    },
    'Telegram technician application alert'
  );
}
