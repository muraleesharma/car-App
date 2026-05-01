import Link from 'next/link';
import { blogPosts } from '@/lib/blog';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';
import { titleWithBrand } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import { breadcrumbSchema } from '@/lib/schema';
import { landingPages } from '@/lib/routes';

export const metadata: Metadata = {
  title: titleWithBrand('Car Care Blog'),
  description:
    'Helpful car maintenance tips for Chennai drivers: service schedule, AC repair signs, oil change importance, brake safety, and more.',
  alternates: { canonical: '/blog' }
};

export default function BlogIndexPage() {
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', item: siteConfig.siteUrl },
    { name: 'Blog', item: `${siteConfig.siteUrl}/blog` }
  ]);

  return (
    <main className="section-padding bg-black">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Blog"
            title="Car Maintenance Tips for Chennai Drivers"
            description="Snippet-ready guides written for local driving conditions and practical upkeep."
            align="left"
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {blogPosts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.05}>
              <article className="rounded-2xl border border-white/10 bg-card p-6">
                <h2 className="text-xl font-semibold text-white">
                  <Link href={`/blog/${post.slug}`} className="hover:text-zinc-100">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm text-zinc-300">{post.description}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-zinc-400">
                  <span>{post.datePublished}</span>
                  <span>·</span>
                  <span>{post.readingTimeMinutes} min read</span>
                </div>
                <div className="mt-5">
                  <Link href={`/blog/${post.slug}`} className="btn-secondary">
                    Read Article
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <section className="mt-14 rounded-2xl border border-white/10 bg-card p-6">
          <h2 className="text-2xl font-semibold text-white">Need Service in Chennai?</h2>
          <p className="mt-3 text-zinc-300">
            Explore our local service pages for fast booking and clear details. HM Car Care is near Virugambakkam Market on Arcot Road.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {landingPages.slice(0, 6).map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-zinc-200 hover:border-white/20"
              >
                {page.h1}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <StructuredData data={breadcrumbs} />
    </main>
  );
}
