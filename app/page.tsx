import { AboutSection } from '@/components/about-section';
import { BackToTop } from '@/components/back-to-top';
import { ContactFormSection } from '@/components/contact-form-section';
import { FinalCtaSection } from '@/components/final-cta-section';
import { FloatingBookingCta } from '@/components/floating-booking-cta';
import { Footer } from '@/components/footer';
import { FaqSection } from '@/components/faq-section';
import { GallerySection } from '@/components/gallery-section';
import { GoogleReviewsSection } from '@/components/google-reviews-section';
import { HeroSection } from '@/components/hero-section';
import { HowItWorksSection } from '@/components/how-it-works';
import { LocationSection } from '@/components/location-section';
import { Navbar } from '@/components/navbar';
import { ServicesSection } from '@/components/services-section';
import { ServicePagesSection } from '@/components/service-pages-section';
import { StickyMobileCta } from '@/components/sticky-mobile-cta';
import { TestimonialsSection } from '@/components/testimonials-section';
import { WhyChooseUs } from '@/components/why-choose-us';
import { HomeSeoContent } from '@/components/home-seo-content';
import { localBusinessSchema, siteConfig } from '@/lib/site';
import { StructuredData } from '@/components/structured-data';
import { faqs, testimonials } from '@/lib/data';
import { faqPageSchema, reviewsSchema, websiteSchema, breadcrumbSchema } from '@/lib/schema';

export default function Home() {
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', item: siteConfig.siteUrl }
  ]);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ServicePagesSection />
        <WhyChooseUs />
        <HomeSeoContent />
        <HowItWorksSection />
        <GallerySection />
        <GoogleReviewsSection />
        <TestimonialsSection />
        <LocationSection />
        <FaqSection />
        <ContactFormSection />
        <FinalCtaSection />
      </main>
      <Footer />

      <FloatingBookingCta />
      <StickyMobileCta />
      <BackToTop />

      <StructuredData data={localBusinessSchema} />
      <StructuredData data={websiteSchema()} />
      <StructuredData data={breadcrumbs} />
      <StructuredData data={faqPageSchema(faqs, '/')} />
      <StructuredData data={reviewsSchema(testimonials, '/')} />
    </>
  );
}
