// Shared GA4 Lead Event Tracker
// Call this on every WhatsApp / Call / lead button click site-wide.
export const trackLeadEvent = (params: {
  method: 'whatsapp' | 'call' | 'form';
  service?: string;
  page?: string;
}) => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'lead',
      event_label: params.method,
      method: params.method,
      service_name: params.service ?? 'general',
      page_path: params.page ?? window.location.pathname,
    });
  }
};
