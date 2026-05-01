import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { landingPages } from '@/lib/routes';
import { siteConfig } from '@/lib/site';
import { titleWithBrand } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import { breadcrumbSchema, faqPageSchema, landingPageServiceSchema } from '@/lib/schema';

function getLanding(slug: string) {
  return landingPages.find((page) => page.slug === slug) || null;
}

export async function generateStaticParams() {
  return landingPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const landing = getLanding(params.slug);
  if (!landing) return {};

  return {
    title: titleWithBrand(landing.title),
    description: landing.description,
    keywords: [landing.primaryKeyword, ...landing.secondaryKeywords],
    alternates: { canonical: `/${landing.slug}` },
    openGraph: {
      title: titleWithBrand(landing.title),
      description: landing.description,
      url: `${siteConfig.siteUrl}/${landing.slug}`,
      siteName: siteConfig.name,
      type: 'website',
      locale: 'en_IN',
      images: [
        {
          url: '/brand/hm-car-care-logo.png',
          width: 1024,
          height: 1024,
          alt: 'HM Car Care Logo'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: titleWithBrand(landing.title),
      description: landing.description,
      images: ['/brand/hm-car-care-logo.png']
    }
  };
}

export default function LandingPage({ params }: { params: { slug: string } }) {
  const landing = getLanding(params.slug);
  if (!landing) notFound();

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', item: siteConfig.siteUrl },
    { name: landing.h1, item: `${siteConfig.siteUrl}/${landing.slug}` }
  ]);

  return (
    <main className="section-padding bg-black">
      <div className="container-default">
        <nav className="text-sm text-zinc-400">
          <Link href="/" className="hover:text-white">
            Home
          </Link>{' '}
          / <span className="text-zinc-200">{landing.h1}</span>
        </nav>

        <header className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <h1 className="text-balance text-3xl font-bold text-white sm:text-4xl">{landing.h1}</h1>
            <p className="mt-4 text-zinc-300">{landing.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={siteConfig.phoneLink} className="btn-primary" data-track="call_click">
                Call HM Car Care
              </Link>
              <Link
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                data-track="whatsapp_click"
              >
                WhatsApp Booking
              </Link>
              <Link href="/#contact" className="btn-secondary">
                Book via Form
              </Link>
            </div>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-card p-6">
            <h2 className="text-xl font-semibold text-white">Visit Our Workshop</h2>
            <p className="mt-3 text-sm text-zinc-300">{siteConfig.address}</p>
            <p className="mt-2 text-sm text-zinc-400">{siteConfig.hours}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={siteConfig.mapLink} target="_blank" rel="noreferrer" className="btn-secondary" data-track="maps_click">
                Get Directions
              </Link>
              <Link href="/#services" className="btn-secondary">
                View Services
              </Link>
            </div>
          </aside>
        </header>

        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-card p-6 lg:col-span-2">
            <h2 className="text-2xl font-semibold text-white">Why Choose HM Car Care</h2>
            <p className="mt-3 text-zinc-300">
              Customers choose us for honest diagnosis, clear estimates, genuine parts options, and customer-friendly support. We serve many
              Indian cars with quicker turnaround than many dealership service centers.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">
                Better pricing than many authorized service centers
              </div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Fast turnaround with clear timelines</div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Genuine parts and reliable options</div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">Pickup and drop support available</div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-card p-6">
            <h2 className="text-2xl font-semibold text-white">Popular Service Pages</h2>
            <div className="mt-4 space-y-2 text-sm text-zinc-300">
              {landingPages
                .filter((p) => p.slug !== landing.slug)
                .slice(0, 5)
                .map((p) => (
                  <Link key={p.slug} href={`/${p.slug}`} className="block rounded-lg border border-white/10 bg-black/20 px-3 py-2 hover:border-white/20">
                    {p.h1}
                  </Link>
                ))}
            </div>
            <div className="mt-4">
              <Link href="/#contact" className="btn-secondary">
                Get a Quick Callback
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-white/10 bg-card p-6">
          <h2 className="text-2xl font-semibold text-white">FAQ</h2>
          <div className="mt-5 space-y-4">
            {landing.faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-white/10 bg-black/20 p-4">
                <summary className="cursor-pointer list-none text-left font-semibold text-white">{faq.question}</summary>
                <p className="mt-3 text-zinc-300">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <StructuredData data={breadcrumbs} />
      <StructuredData data={landingPageServiceSchema(landing)} />
      <StructuredData data={faqPageSchema(landing.faqs, `/${landing.slug}`)} />
    </main>
  );
}

