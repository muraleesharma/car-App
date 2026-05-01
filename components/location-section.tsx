import { siteConfig } from '@/lib/site';
import { Clock3, MapPin, Navigation, Phone } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function LocationSection() {
  const mapEmbed = 'https://www.google.com/maps?q=13.0467331,80.1926928&z=17&output=embed';

  return (
    <section id="location" className="section-padding bg-black">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Visit Us"
            title="Located Near Virugambakkam Market, Chandra Mall"
            description="Easy-to-reach workshop location on Arcot Road with customer-friendly support all week."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-card">
              <iframe
                src={mapEmbed}
                loading="lazy"
                className="h-[340px] w-full sm:h-[420px]"
                referrerPolicy="no-referrer-when-downgrade"
                title="HM Car Care location map"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-white/10 bg-card p-6">
              <h3 className="text-2xl font-semibold text-white">HM Car Care</h3>
              <div className="mt-5 space-y-4 text-zinc-300">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <span>{siteConfig.address}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock3 className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <span>Open all 7 days · 9:00 AM - 7:00 PM</span>
                </p>
                <p className="text-sm text-zinc-400">Landmark: Near Virugambakkam Market, Chandra Mall, Arcot Road.</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={siteConfig.mapLink} target="_blank" rel="noreferrer" className="btn-primary" data-track="maps_click">
                  <Navigation className="h-4 w-4" />
                  Open in Maps
                </Link>
                <Link href={siteConfig.phoneLink} className="btn-secondary" data-track="call_click">
                  <Phone className="h-4 w-4" />
                  Call Now
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
