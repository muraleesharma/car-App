const rawPhoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+91 9840405573';
const rawWhatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919840405573';
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

const phoneDigits = rawPhoneNumber.replace(/[^\d+]/g, '');
const whatsappDigits = rawWhatsappNumber.replace(/[^\d]/g, '');

export const siteConfig = {
  name: 'HM Car Care',
  title: 'HM Car Care | Best Car Service in Virugambakkam Chennai',
  description:
    'Affordable multi-brand car service, repair, denting, painting, AC repair, pickup & drop in Virugambakkam Chennai. Book HM Car Care today.',
  keywords: [
    'car service Chennai',
    'mechanic Virugambakkam',
    'car repair Arcot Road',
    'affordable car garage Chennai',
    'HM Car Care'
  ],
  siteUrl: rawSiteUrl,
  phoneDisplay: rawPhoneNumber,
  phoneLink: `tel:${phoneDigits}`,
  whatsappLink: `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    "Hi HM Car Care, I'd like to book a service for my car."
  )}`,
  mapLink:
    'https://www.google.com/maps/place/HM+CAR+CARE/@13.0467331,80.1926928,17z/data=!4m7!3m6!1s0x3a5266cdd0823a8b:0xf00247c025d0556c!4b1!8m2!3d13.0467331!4d80.1926928!16s%2Fg%2F11hcjyw64v?entry=ttu&g_ep=EgoyMDI2MDQxNC4wIKXMDSoASAFQAw%3D%3D',
  address: 'No : 112, Near Virugambakkam Market, Chandra Mall, Arcot Road, Virugambakkam, Chennai-600092, Tamil Nadu',
  hours: 'Open Daily 9:00 AM - 7:00 PM'
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['AutomotiveBusiness', 'LocalBusiness', 'AutoRepair'],
  name: siteConfig.name,
  image: `${rawSiteUrl}/brand/hm-car-care-logo.png`,
  description: siteConfig.description,
  telephone: rawPhoneNumber,
  url: rawSiteUrl,
  hasMap: siteConfig.mapLink,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No : 112, Near Virugambakkam Market, Chandra Mall, Arcot Road, Virugambakkam',
    addressLocality: 'Chennai',
    postalCode: '600092',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN'
  },
  areaServed: ['Virugambakkam', 'Chennai'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '19:00'
    }
  ],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 13.0467331,
    longitude: 80.1926928
  },
  sameAs: [siteConfig.mapLink],
  makesOffer: [
    { '@type': 'Offer', name: 'Periodic Service' },
    { '@type': 'Offer', name: 'Engine Diagnostics' },
    { '@type': 'Offer', name: 'Brake Service' },
    { '@type': 'Offer', name: 'Suspension Repair' },
    { '@type': 'Offer', name: 'AC Repair' },
    { '@type': 'Offer', name: 'Denting & Painting' },
    { '@type': 'Offer', name: 'Pickup & Drop Service' }
  ],
  priceRange: '₹₹'
};
