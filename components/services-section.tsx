import { serviceItems } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-zinc-950">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="Complete Car Service & Repair Solutions"
            description="From preventive maintenance to complex mechanical repairs, HM Car Care provides dependable, affordable, and quick service for everyday Chennai drivers."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {serviceItems.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.03}>
                <article className="group h-full rounded-2xl border border-white/10 bg-card p-6 transition hover:-translate-y-1 hover:border-red-500/50 hover:shadow-glow">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-accent">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm text-zinc-300">{service.description}</p>
                  <p className="mt-3 text-sm text-zinc-200">
                    <span className="font-medium text-white">Benefits:</span> {service.benefits}
                  </p>
                  <Link
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent transition group-hover:gap-3"
                  >
                    Book This Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
