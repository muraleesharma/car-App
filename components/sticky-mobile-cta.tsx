import { siteConfig } from '@/lib/site';
import { MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';

export function StickyMobileCta() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/95 p-3 backdrop-blur md:hidden"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <Link href={siteConfig.phoneLink} className="btn-primary w-full justify-center text-sm" data-track="call_click">
          <Phone className="h-4 w-4" />
          Call Now
        </Link>
        <Link
          href={siteConfig.whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary w-full justify-center text-sm"
          data-track="whatsapp_click"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </Link>
      </div>
    </div>
  );
}
