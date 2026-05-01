import { siteConfig } from '@/lib/site';
import { MessageCircle, PhoneCall } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from './reveal';

export function FinalCtaSection() {
  return (
    <section className="section-padding bg-zinc-950">
      <div className="container-default">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-zinc-900 via-zinc-900 to-red-950 p-8 text-center sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Final Call To Action</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Need Reliable Car Service in Chennai?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-zinc-300">
              Connect with HM Car Care today for dependable repairs, fair pricing, and quick turnaround from a trusted local team.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href={siteConfig.phoneLink} className="btn-primary" data-track="call_click">
                <PhoneCall className="h-4 w-4" />
                Call HM Car Care
              </Link>
              <Link
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                data-track="whatsapp_click"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Booking
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
