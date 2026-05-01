import { siteConfig } from '@/lib/site';

export type LandingSlug =
  | 'car-service-virugambakkam'
  | 'car-mechanic-virugambakkam'
  | 'car-ac-repair-chennai'
  | 'denting-painting-chennai'
  | 'oil-change-chennai'
  | 'car-battery-replacement-chennai'
  | 'multi-brand-car-service-chennai';

export interface LandingPageConfig {
  slug: LandingSlug;
  title: string;
  description: string;
  h1: string;
  intro: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  faqs: { question: string; answer: string }[];
}

export const landingPages: LandingPageConfig[] = [
  {
    slug: 'car-service-virugambakkam',
    title: 'Car Service in Virugambakkam | HM Car Care Chennai',
    description:
      'Book affordable, honest car service in Virugambakkam, Chennai. Periodic service, oil change, brakes, AC, pickup & drop. Call HM Car Care today.',
    h1: 'Car Service in Virugambakkam, Chennai',
    intro:
      'HM Car Care is a trusted multi-brand car service center near Virugambakkam Market. We deliver clear estimates, genuine parts options, and dependable same-day service for many Indian cars.',
    primaryKeyword: 'car service virugambakkam',
    secondaryKeywords: ['car service chennai', 'car workshop arcot road', 'affordable car service near me'],
    faqs: [
      {
        question: 'Do you provide same-day car service in Virugambakkam?',
        answer:
          'Yes, many periodic services and common repairs are completed the same day depending on workload and parts availability.'
      },
      {
        question: 'Is pickup and drop available?',
        answer: 'Yes. Pickup and drop can be arranged based on your location and scheduling.'
      },
      {
        question: 'Do you share a cost estimate before starting work?',
        answer: 'Yes. We share diagnosis and estimate first, and proceed only after your approval.'
      }
    ]
  },
  {
    slug: 'car-mechanic-virugambakkam',
    title: 'Car Mechanic in Virugambakkam | HM Car Care Chennai',
    description:
      'Looking for a trusted car mechanic in Virugambakkam, Chennai? HM Car Care handles repairs, diagnostics, brakes, suspension, AC and more.',
    h1: 'Trusted Car Mechanic in Virugambakkam, Chennai',
    intro:
      'For daily commuters and families in Virugambakkam, HM Car Care provides honest diagnosis and reliable mechanical repairs for Indian hatchbacks, sedans, and SUVs.',
    primaryKeyword: 'car mechanic virugambakkam',
    secondaryKeywords: ['mechanic shop near virugambakkam market', 'car repair chennai', 'multi brand car service chennai'],
    faqs: [
      {
        question: 'Do you repair Maruti, Hyundai, Tata, and Mahindra?',
        answer:
          'Yes. We are a multi-brand workshop and routinely service popular Indian car brands and models.'
      },
      {
        question: 'Can you help with emergency repairs?',
        answer: 'Yes. Call us and we will guide you on the quickest next step based on the issue.'
      },
      {
        question: 'Do you use genuine spare parts?',
        answer:
          'Yes. We use genuine parts whenever available, and explain options clearly based on your budget.'
      }
    ]
  },
  {
    slug: 'car-ac-repair-chennai',
    title: 'Car AC Repair in Chennai | HM Car Care Virugambakkam',
    description:
      'Car AC repair in Chennai with quick diagnosis. Gas refill, leak check, compressor and cooling issues fixed at HM Car Care, Virugambakkam.',
    h1: 'Car AC Repair in Chennai (Virugambakkam)',
    intro:
      'Beat Chennai heat with reliable AC checks and repairs. HM Car Care handles cooling performance, leak inspection, gas refill, and component repairs with transparent pricing.',
    primaryKeyword: 'car ac repair chennai',
    secondaryKeywords: ['car workshop arcot road', 'car repair chennai', 'affordable car service near me'],
    faqs: [
      {
        question: 'How do I know my car AC needs repair?',
        answer:
          'Common signs include weak cooling, foul smell, unusual noise, or cooling that fades after a few minutes.'
      },
      {
        question: 'Do you do AC gas refill?',
        answer: 'Yes. We check for leaks and refill gas based on the system requirement.'
      },
      {
        question: 'How long does AC repair take?',
        answer: 'Many AC checks are quick. Repair time depends on the issue and parts availability.'
      }
    ]
  },
  {
    slug: 'denting-painting-chennai',
    title: 'Denting & Painting in Chennai | HM Car Care Virugambakkam',
    description:
      'Professional denting and painting in Chennai. Scratch removal, panel dent repair, paint touch-up and restoration at HM Car Care, Virugambakkam.',
    h1: 'Denting & Painting in Chennai (Virugambakkam)',
    intro:
      'From small scratches to accident repairs, HM Car Care provides neat bodywork and paint restoration. We focus on a clean finish and clear delivery timelines.',
    primaryKeyword: 'denting painting virugambakkam',
    secondaryKeywords: ['denting painting chennai', 'car workshop arcot road', 'car repair chennai'],
    faqs: [
      {
        question: 'Can you match the original paint shade?',
        answer:
          'Yes. We aim for the closest possible match and confirm expectations based on panel condition and paint type.'
      },
      {
        question: 'Do you assist with insurance repairs?',
        answer: 'Yes. We can guide you on claim-ready repair documentation and coordination.'
      },
      {
        question: 'How long does denting and painting take?',
        answer: 'Timelines vary by panel count and curing time. We share an estimate before starting.'
      }
    ]
  },
  {
    slug: 'oil-change-chennai',
    title: 'Engine Oil Change in Chennai | HM Car Care Virugambakkam',
    description:
      'Engine oil change in Chennai with recommended oil grade and filter replacement. Maintain mileage and engine life at HM Car Care, Virugambakkam.',
    h1: 'Engine Oil Change in Chennai (Virugambakkam)',
    intro:
      'Regular oil changes keep engines cleaner and smoother. HM Car Care replaces engine oil and filters with the right grade for your car and driving conditions.',
    primaryKeyword: 'oil change chennai',
    secondaryKeywords: ['car service chennai', 'car service virugambakkam', 'affordable car service near me'],
    faqs: [
      {
        question: 'How often should I change engine oil in Chennai?',
        answer:
          'It depends on your car and oil type. As a practical guideline, many cars benefit from oil and filter changes every 7,000-10,000 km.'
      },
      {
        question: 'Do you change oil filters as well?',
        answer: 'Yes. We recommend changing the oil filter along with engine oil for best results.'
      },
      {
        question: 'Will you suggest the correct oil grade?',
        answer: 'Yes. We follow your vehicle recommendation and advise based on driving usage.'
      }
    ]
  },
  {
    slug: 'car-battery-replacement-chennai',
    title: 'Car Battery Replacement in Chennai | HM Car Care Virugambakkam',
    description:
      'Car battery check and replacement in Chennai. Quick testing, replacement, and charging system check at HM Car Care, Virugambakkam.',
    h1: 'Car Battery Replacement in Chennai (Virugambakkam)',
    intro:
      'Avoid unexpected breakdowns with a battery health check. HM Car Care tests battery performance, terminals, and charging system, and replaces batteries when needed.',
    primaryKeyword: 'car battery replacement chennai',
    secondaryKeywords: ['car repair chennai', 'car service chennai', 'car mechanic virugambakkam'],
    faqs: [
      {
        question: 'How do I know if my battery is weak?',
        answer:
          'Slow cranking, dim lights, repeated jump starts, or battery warning signs indicate a battery check is needed.'
      },
      {
        question: 'Do you check alternator/charging system?',
        answer: 'Yes. We check charging voltage so you can avoid repeat battery failures.'
      },
      {
        question: 'How long does replacement take?',
        answer: 'Battery testing and replacement is typically quick, depending on model and availability.'
      }
    ]
  },
  {
    slug: 'multi-brand-car-service-chennai',
    title: 'Multi Brand Car Service in Chennai | HM Car Care Virugambakkam',
    description:
      'Multi brand car service in Chennai for Indian cars. Periodic service, repairs, AC, denting, painting, pickup & drop at HM Car Care, Virugambakkam.',
    h1: 'Multi Brand Car Service in Chennai (Virugambakkam)',
    intro:
      'HM Car Care is a customer-friendly multi-brand workshop serving Indian cars in Chennai. Get reliable repairs, transparent estimates, and quicker turnaround than many dealership workshops.',
    primaryKeyword: 'multi brand car service chennai',
    secondaryKeywords: ['car service chennai', 'car repair chennai', 'car workshop arcot road'],
    faqs: [
      {
        question: 'Which car brands do you service?',
        answer:
          'We service many Indian car brands and common models. Share your model on WhatsApp for confirmation.'
      },
      {
        question: 'Do you provide warranty support?',
        answer: 'Selected parts and jobs include warranty support. We explain details during job confirmation.'
      },
      {
        question: 'Can I get a quote before visiting?',
        answer: 'Yes. Send your issue details on WhatsApp and we will share a preliminary estimate.'
      }
    ]
  }
];

export function landingUrl(slug: LandingSlug) {
  return `${siteConfig.siteUrl}/${slug}`;
}
