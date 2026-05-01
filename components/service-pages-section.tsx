import Link from 'next/link';
import { landingPages } from '@/lib/routes';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function ServicePagesSection() {
  return (
    <section id="service-pages" className="section-padding bg-black">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Local Service Pages"
            title="Car Service & Repair Near Virugambakkam, Chennai"
            description="Explore dedicated pages for popular services and local search queries. These help customers find the exact repair they need quickly."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {landingPages.map((page, index) => (
            <Reveal key={page.slug} delay={index * 0.04}>
              <article className="rounded-2xl border border-white/10 bg-card p-6 transition hover:-translate-y-1 hover:border-white/20">
                <h3 className="text-lg font-semibold text-white">
                  <Link href={`/${page.slug}`} className="hover:text-zinc-100">
                    {page.h1}
                  </Link>
                </h3>
                <p className="mt-3 text-sm text-zinc-300">{page.description}</p>
                <div className="mt-5">
                  <Link href={`/${page.slug}`} className="btn-secondary">
                    View Details
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
