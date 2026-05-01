'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function EventTracker() {
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const element = target.closest<HTMLElement>('[data-track]');
      if (!element) return;

      const action = element.dataset.track || 'click';
      const label = element instanceof HTMLAnchorElement ? element.href : undefined;

      window.gtag?.('event', action, {
        event_category: 'engagement',
        event_label: label
      });

      // Mirror events to Meta Pixel if configured.
      if (action === 'call_click') window.fbq?.('trackCustom', 'CallClick');
      if (action === 'whatsapp_click') window.fbq?.('trackCustom', 'WhatsAppClick');
      if (action === 'maps_click') window.fbq?.('trackCustom', 'MapsClick');
      if (action === 'booking_cta') window.fbq?.('trackCustom', 'BookingCTA');
    };

    document.addEventListener('click', handler, true);
    return () => document.removeEventListener('click', handler, true);
  }, []);

  return null;
}
