import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts, getBlogPost } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { titleWithBrand } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import { blogPostingSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getBlogPost(params.slug);
  if (!post) return {};

  return {
    title: titleWithBrand(post.title),
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: titleWithBrand(post.title),
      description: post.description,
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
      siteName: siteConfig.name,
      type: 'article',
      locale: 'en_IN',
      images: [
        {
          url: '/brand/hm-car-care-logo.png',
          width: 1024,
          height: 1024,
          alt: 'HM Car Care Logo'
        }
      ]
    }
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', item: siteConfig.siteUrl },
    { name: 'Blog', item: `${siteConfig.siteUrl}/blog` },
    { name: post.title, item: `${siteConfig.siteUrl}/blog/${post.slug}` }
  ]);

  return (
    <main className="section-padding bg-black">
      <div className="container-default">
        <nav className="text-sm text-zinc-400">
          <Link href="/" className="hover:text-white">
            Home
          </Link>{' '}
          /{' '}
          <Link href="/blog" className="hover:text-white">
            Blog
          </Link>{' '}
          / <span className="text-zinc-200">{post.title}</span>
        </nav>

        <header className="mt-6 max-w-3xl">
          <h1 className="text-balance text-3xl font-bold text-white sm:text-4xl">{post.title}</h1>
          <p className="mt-4 text-zinc-300">{post.description}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-zinc-400">
            <span>{post.datePublished}</span>
            <span>·</span>
            <span>{post.readingTimeMinutes} min read</span>
          </div>
        </header>

        <article className="mt-10 max-w-3xl space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold text-white">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-zinc-300">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </article>

        <section className="mt-12 max-w-3xl rounded-2xl border border-white/10 bg-card p-6">
          <h2 className="text-2xl font-semibold text-white">Need Help With Your Car?</h2>
          <p className="mt-3 text-zinc-300">
            HM Car Care provides multi-brand service and repairs near Virugambakkam Market, Chennai. Call or WhatsApp to book.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={siteConfig.phoneLink} className="btn-primary" data-track="call_click">
              Call Now
            </Link>
            <Link href={siteConfig.whatsappLink} target="_blank" rel="noreferrer" className="btn-secondary" data-track="whatsapp_click">
              WhatsApp Booking
            </Link>
            <Link href="/#contact" className="btn-secondary">
              Booking Form
            </Link>
          </div>
        </section>
      </div>

      <StructuredData data={breadcrumbs} />
      <StructuredData data={blogPostingSchema(post)} />
      <StructuredData data={faqPageSchema(post.faqs, `/blog/${post.slug}`)} />
    </main>
  );
}

