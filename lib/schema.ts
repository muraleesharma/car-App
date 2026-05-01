import { siteConfig } from '@/lib/site';
import { absoluteUrl } from '@/lib/seo';
import type { LandingPageConfig } from '@/lib/routes';
import type { BlogPost } from '@/lib/blog';

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[], urlPathname: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    })),
    url: absoluteUrl(urlPathname)
  };
}

export function breadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: entry.item
    }))
  };
}

export function reviewsSchema(reviews: { name: string; place?: string; text: string }[], urlPathname: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: reviews.map((review, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Review',
        reviewBody: review.text,
        author: { '@type': 'Person', name: review.name },
        publisher: { '@type': 'Organization', name: siteConfig.name }
      }
    })),
    url: absoluteUrl(urlPathname)
  };
}

export function landingPageServiceSchema(landing: LandingPageConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: landing.h1,
    description: landing.description,
    areaServed: ['Virugambakkam', 'Chennai'],
    provider: {
      '@type': ['AutomotiveBusiness', 'LocalBusiness'],
      name: siteConfig.name,
      telephone: siteConfig.phoneDisplay,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.address,
        addressLocality: 'Chennai',
        postalCode: '600092',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN'
      }
    },
    url: absoluteUrl(`/${landing.slug}`)
  };
}

export function blogPostingSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified || post.datePublished,
    author: { '@type': 'Organization', name: siteConfig.name },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/hm-car-care-logo.png') }
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/blog/${post.slug}`) },
    image: [absoluteUrl('/brand/hm-car-care-logo.png')]
  };
}

