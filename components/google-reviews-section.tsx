import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function GoogleReviewsSection() {
  return (
    <section className="section-padding bg-black">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Trust Signals"
            title="Local Drivers Trust HM Car Care"
            description="Want to confirm location and directions fast? Check HM Car Care on Google Maps and contact us in one tap."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-card p-6">
              <h2 className="text-2xl font-semibold text-white">Find Us on Google Maps</h2>
              <p className="mt-3 text-zinc-300">
                Our workshop is near Virugambakkam Market and Chandra Mall on Arcot Road. Open daily 9:00 AM to 7:00 PM.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={siteConfig.mapLink} target="_blank" rel="noreferrer" className="btn-primary" data-track="maps_click">
                  Open in Maps
                </Link>
                <Link href={siteConfig.phoneLink} className="btn-secondary" data-track="call_click">
                  Call Now
                </Link>
                <Link href={siteConfig.whatsappLink} target="_blank" rel="noreferrer" className="btn-secondary" data-track="whatsapp_click">
                  WhatsApp
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-white/10 bg-card p-6">
              <h2 className="text-2xl font-semibold text-white">What Customers Usually Mention</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Honest diagnosis and clear estimates</div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Affordable pricing vs many service centers</div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Fast turnaround for common repairs</div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Clean finish for denting and painting</div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Pickup and drop support for busy schedules</div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Trusted local workshop with repeat customers</div>
              </div>
              <p className="mt-4 text-xs text-zinc-500">
                For live reviews and latest updates, open Google Maps listing and contact the workshop directly.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

