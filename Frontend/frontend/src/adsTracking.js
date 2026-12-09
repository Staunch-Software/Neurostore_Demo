   export function trackEvent(name, params = {}) {
     try {
       if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
         window.gtag('event', name, params);
       }
     } catch (e) {
       // tracking must never break the site
     }
   }

   export function trackAdsConversion(sendTo, params = {}) {
     trackEvent('conversion', { send_to: sendTo, ...params });
   }

// GA4 recommended event: fire ONLY after a form was accepted by the backend.
export function trackLead(source, params = {}) {
  trackEvent('generate_lead', { lead_source: source, currency: 'INR', ...params });
}
