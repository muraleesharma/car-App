import Link from 'next/link';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function HomeSeoContent() {
  return (
    <section className="section-padding bg-zinc-950">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Chennai Local SEO"
            title="Affordable Car Service and Repair in Virugambakkam, Chennai"
            description="Keyword-focused content to help local drivers find HM Car Care for multi-brand service, repairs, AC work, denting & painting, and pickup & drop."
            align="left"
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="rounded-2xl border border-white/10 bg-card p-6">
              <h2 className="text-2xl font-semibold text-white">Best Car Service in Virugambakkam</h2>
              <p className="mt-3 text-zinc-300">
                If you are searching for <strong>car service Virugambakkam</strong> or a <strong>car mechanic Virugambakkam</strong>, HM Car
                Care is a trusted local workshop near Virugambakkam Market. We focus on clear estimates, honest diagnosis, and quality work
                for Indian cars.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/car-service-virugambakkam" className="btn-secondary">
                  Car Service Virugambakkam
                </Link>
                <Link href="/car-mechanic-virugambakkam" className="btn-secondary">
                  Car Mechanic Virugambakkam
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.06}>
            <article className="rounded-2xl border border-white/10 bg-card p-6">
              <h2 className="text-2xl font-semibold text-white">Affordable Alternative to Dealership Service Centers</h2>
              <p className="mt-3 text-zinc-300">
                Many customers choose HM Car Care as an affordable alternative to dealership workshops. We provide practical solutions with
                genuine parts options, faster turnaround for common repairs, and customer-friendly support for families and working
                professionals in Chennai.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/multi-brand-car-service-chennai" className="btn-secondary">
                  Multi Brand Car Service Chennai
                </Link>
                <Link href="/#contact" className="btn-secondary">
                  Get a Quick Callback
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="rounded-2xl border border-white/10 bg-card p-6">
              <h2 className="text-2xl font-semibold text-white">Indian Car Specialists</h2>
              <p className="mt-3 text-zinc-300">
                We regularly service Indian hatchbacks, sedans, and SUVs including popular models from Maruti, Hyundai, Tata, and Mahindra.
                From periodic service to mechanical repairs, we keep your car reliable for Chennai traffic and daily commute.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/oil-change-chennai" className="btn-secondary">
                  Oil Change Chennai
                </Link>
                <Link href="/car-battery-replacement-chennai" className="btn-secondary">
                  Battery Replacement Chennai
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.18}>
            <article className="rounded-2xl border border-white/10 bg-card p-6">
              <h2 className="text-2xl font-semibold text-white">Same Day Repair Services + Pickup & Drop</h2>
              <p className="mt-3 text-zinc-300">
                Need quick help? Many periodic services and common repairs are completed the same day depending on parts availability. We
                also support pickup and drop to make car maintenance easier for busy schedules in Chennai.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/car-ac-repair-chennai" className="btn-secondary">
                  Car AC Repair Chennai
                </Link>
                <Link href="/denting-painting-chennai" className="btn-secondary">
                  Denting & Painting Chennai
                </Link>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.22} className="mt-10 rounded-2xl border border-white/10 bg-card p-6">
          <h2 className="text-2xl font-semibold text-white">Voice Search Friendly Answers</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm font-semibold text-white">“Best car mechanic near Virugambakkam?”</p>
              <p className="mt-2 text-sm text-zinc-300">
                HM Car Care is near Virugambakkam Market on Arcot Road. Call or WhatsApp to book a service slot.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm font-semibold text-white">“Affordable car repair shop in Chennai?”</p>
              <p className="mt-2 text-sm text-zinc-300">
                We provide honest diagnosis, clear estimates, and reliable repairs for Indian cars with customer-friendly pricing.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.26} className="mt-8 text-center">
          <Link href="/#contact" className="btn-primary" data-track="booking_cta">
            Book Service Now
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

