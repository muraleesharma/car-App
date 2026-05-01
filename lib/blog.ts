export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  datePublished: string; // YYYY-MM-DD
  dateModified?: string; // YYYY-MM-DD
  keywords: string[];
  readingTimeMinutes: number;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-often-should-you-service-your-car-in-india',
    title: 'How Often Should You Service Your Car in India?',
    description:
      'A practical service schedule for Indian driving conditions, Chennai traffic, and common maintenance items to prevent breakdowns.',
    datePublished: '2026-04-17',
    keywords: ['car service schedule India', 'periodic service', 'car service Chennai', 'Virugambakkam car service'],
    readingTimeMinutes: 6,
    sections: [
      {
        heading: 'A Simple Service Schedule for Daily Drivers',
        paragraphs: [
          'For most hatchbacks, sedans, and SUVs in India, periodic service every 7,000 to 10,000 km is a practical baseline. If your usage includes heavy traffic, short trips, or dusty roads, service sooner.',
          'In Chennai conditions, preventive maintenance is usually cheaper than breakdown repairs. Regular checks keep mileage stable and reduce unexpected issues.'
        ]
      },
      {
        heading: 'What to Include in Periodic Service',
        paragraphs: [
          'A good periodic service typically includes engine oil and filter change, fluid top-ups, brake inspection, battery check, AC performance check, and a general underbody inspection.',
          'Always ask for an estimate before work begins and request a clear explanation of what is being replaced and why.'
        ]
      },
      {
        heading: 'When You Should Service Earlier',
        paragraphs: [
          'Service earlier if you notice warning lights, reduced pickup, unusual noises, overheating, or frequent idling in traffic. These symptoms usually become costlier if ignored.',
          'If you recently bought a used car, a baseline service helps you start with a known maintenance state.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Is 10,000 km service always safe?',
        answer:
          'It depends on your car, oil type, and driving conditions. Many drivers benefit from 7,000-10,000 km intervals in India, especially with city traffic.'
      },
      {
        question: 'Do I need service if my mileage is low?',
        answer:
          'Yes. Even low-mileage cars need periodic checks because fluids, filters, and rubber parts age over time.'
      }
    ]
  },
  {
    slug: 'signs-your-car-ac-needs-repair',
    title: 'Signs Your Car AC Needs Repair',
    description:
      'Weak cooling, bad smell, noise, and fogging: learn the common symptoms of AC issues and when to get a check.',
    datePublished: '2026-04-17',
    keywords: ['car AC repair', 'car AC Chennai', 'AC gas refill', 'Virugambakkam mechanic'],
    readingTimeMinutes: 5,
    sections: [
      {
        heading: 'Top Signs of AC Trouble',
        paragraphs: [
          'Weak cooling, cooling that drops after a few minutes, and a bad smell from vents are common signs. Unusual compressor noise and excessive fogging can also indicate AC issues.',
          'In Chennai heat, even small AC inefficiencies feel significant, so early checks help avoid bigger repairs.'
        ]
      },
      {
        heading: 'Why AC Problems Happen',
        paragraphs: [
          'AC issues can come from low refrigerant, leaks, blocked cabin filters, condenser problems, electrical faults, or compressor wear.',
          'A proper diagnosis usually includes leak checks, pressure checks, and airflow inspection.'
        ]
      }
    ],
    faqs: [
      { question: 'Do you do AC gas refill?', answer: 'Yes. We check for leaks first and refill based on system requirement.' },
      { question: 'How long does an AC check take?', answer: 'Most checks are quick. Repair time depends on the issue and parts.' }
    ]
  },
  {
    slug: 'why-engine-oil-change-matters',
    title: 'Why Engine Oil Change Matters',
    description:
      'Engine oil protects your engine from wear and overheating. Learn how timely oil changes improve mileage and engine life.',
    datePublished: '2026-04-17',
    keywords: ['engine oil change', 'oil change Chennai', 'car maintenance', 'Virugambakkam car service'],
    readingTimeMinutes: 5,
    sections: [
      {
        heading: 'What Engine Oil Does',
        paragraphs: [
          'Engine oil lubricates moving parts, reduces friction, carries away heat, and helps keep internal components clean.',
          'Over time, oil breaks down and collects contaminants, reducing its protective effect.'
        ]
      },
      {
        heading: 'What Happens if You Delay Oil Changes',
        paragraphs: [
          'Delaying oil changes can increase engine wear, reduce mileage, and lead to overheating or sludge build-up.',
          'A small cost today can prevent bigger repair bills later.'
        ]
      }
    ],
    faqs: [
      { question: 'Do you change oil filters?', answer: 'Yes. We recommend replacing the oil filter along with engine oil.' },
      { question: 'Will you suggest the correct oil grade?', answer: 'Yes. We follow manufacturer recommendations and usage.' }
    ]
  },
  {
    slug: 'car-brake-problems-you-should-never-ignore',
    title: 'Car Brake Problems You Should Never Ignore',
    description:
      'Brake noise, vibrations, and soft pedal feel can be risky. Learn the warning signs and why timely checks matter.',
    datePublished: '2026-04-17',
    keywords: ['brake service', 'car repair Chennai', 'brake noise', 'Virugambakkam mechanic'],
    readingTimeMinutes: 6,
    sections: [
      {
        heading: 'Common Brake Warning Signs',
        paragraphs: [
          'Squealing or grinding noise, vibration while braking, pulling to one side, and a soft brake pedal are common indicators.',
          'If your braking distance increases, do not delay a check.'
        ]
      },
      {
        heading: 'Why Brake Checks Save Money',
        paragraphs: [
          'Early brake pad replacement can prevent disc damage. Timely brake fluid checks also help maintain consistent braking performance.',
          'A quick inspection helps you plan costs instead of reacting to urgent repairs.'
        ]
      }
    ],
    faqs: [
      { question: 'Do you replace brake pads and discs?', answer: 'Yes. We inspect and replace parts based on wear and safety.' },
      { question: 'How long does brake service take?', answer: 'Many brake services are same-day depending on parts availability.' }
    ]
  },
  {
    slug: 'dealership-vs-local-garage-which-is-better',
    title: 'Dealership vs Local Garage: Which is Better?',
    description:
      'Compare dealership workshops and trusted local garages for pricing, turnaround time, transparency, and service quality.',
    datePublished: '2026-04-17',
    keywords: ['dealership vs local garage', 'car service Chennai', 'multi brand service center', 'Virugambakkam garage'],
    readingTimeMinutes: 7,
    sections: [
      {
        heading: 'Cost and Transparency',
        paragraphs: [
          'Dealership service can be convenient, but pricing may be higher. A trusted local garage often provides more flexible options and clearer explanations for replacement decisions.',
          'The best choice depends on the job type, budget, and urgency.'
        ]
      },
      {
        heading: 'Turnaround Time and Personal Support',
        paragraphs: [
          'Local garages usually offer faster turnaround for common repairs and more direct communication with technicians.',
          'For specialized warranty work, dealerships can be the right fit.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can local garages use genuine parts?',
        answer: 'Yes. Many local garages use genuine parts and provide transparent options based on availability.'
      },
      { question: 'Is a local garage good for used cars?', answer: 'Yes. Used cars often benefit from practical, cost-effective maintenance.' }
    ]
  },
  {
    slug: 'how-to-save-money-on-car-maintenance',
    title: 'How to Save Money on Car Maintenance',
    description:
      'Practical habits to reduce repair costs: preventive service, timely oil changes, tire care, and early diagnosis.',
    datePublished: '2026-04-17',
    keywords: ['save money car maintenance', 'car service Chennai', 'preventive maintenance', 'Virugambakkam mechanic'],
    readingTimeMinutes: 6,
    sections: [
      {
        heading: 'Preventive Maintenance Beats Breakdowns',
        paragraphs: [
          'Most expensive repairs begin as small issues. Regular inspections and timely replacements help you avoid major failures.',
          'A clear estimate before work starts keeps spending predictable.'
        ]
      },
      {
        heading: 'Simple Habits That Reduce Costs',
        paragraphs: [
          'Maintain tire pressure, avoid hard braking, keep AC filters clean, and do oil changes on time. Small habits often improve mileage and reduce component wear.',
          'If you notice new noise or vibration, get a quick diagnosis early.'
        ]
      }
    ],
    faqs: [
      { question: 'Do you provide pickup and drop?', answer: 'Yes. Pickup and drop can be arranged based on availability.' },
      { question: 'Do you share estimates before repair?', answer: 'Yes. We always share an estimate and proceed after approval.' }
    ]
  }
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug) || null;
}

