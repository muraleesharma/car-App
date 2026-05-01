import {
  Activity,
  BatteryCharging,
  Droplets,
  Paintbrush2,
  ShieldCheck,
  Snowflake,
  SprayCan,
  Truck,
  Wrench,
  CalendarClock,
  Cpu,
  Disc,
  Waves,
  Compass
} from 'lucide-react';

export const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Local Pages', href: '#service-pages' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
  { label: 'Blog', href: '/blog' }
];

export const trustBadges = [
  'Experienced Mechanics',
  'Genuine Spare Parts',
  'Affordable Pricing',
  'Fast Delivery'
];

export const serviceItems = [
  {
    icon: CalendarClock,
    title: 'Periodic Service',
    description: 'Scheduled service packages for smooth daily driving in Chennai conditions.',
    benefits: 'Better mileage, reduced breakdowns, and longer engine life.'
  },
  {
    icon: Cpu,
    title: 'Engine Diagnostics',
    description: 'Advanced scan-based checks to identify hidden engine and sensor issues quickly.',
    benefits: 'Accurate diagnosis saves time and prevents unnecessary part changes.'
  },
  {
    icon: Disc,
    title: 'Brake Service',
    description: 'Brake pad, disc, and fluid inspection with reliable replacements when needed.',
    benefits: 'Safer stopping, reduced noise, and improved driving confidence.'
  },
  {
    icon: Waves,
    title: 'Suspension Repair',
    description: 'Fixes for shocks, struts, and suspension components for rough city roads.',
    benefits: 'Better ride comfort, control, and tire life.'
  },
  {
    icon: Snowflake,
    title: 'AC Repair',
    description: 'Cooling performance checks, gas refill, leak inspection, and AC repairs.',
    benefits: 'Faster cooling and comfortable commutes in Chennai heat.'
  },
  {
    icon: Droplets,
    title: 'Oil Change',
    description: 'Engine oil and filter replacement using recommended grade products.',
    benefits: 'Cleaner engine internals and smoother performance.'
  },
  {
    icon: BatteryCharging,
    title: 'Battery Check & Replacement',
    description: 'Battery health, charging system, and terminal checks with quick replacements.',
    benefits: 'Reliable starts and fewer roadside battery failures.'
  },
  {
    icon: Paintbrush2,
    title: 'Denting & Painting',
    description: 'Body dent correction and paint restoration for scratches and accident marks.',
    benefits: 'Factory-like finish and improved resale value.'
  },
  {
    icon: SprayCan,
    title: 'Car Wash & Interior Cleaning',
    description: 'Exterior foam wash and interior deep cleaning for complete freshness.',
    benefits: 'Cleaner cabin, better hygiene, and glossy shine.'
  },
  {
    icon: Activity,
    title: 'Clutch Repair',
    description: 'Clutch plate inspection, tuning, and replacement for smooth gear shifts.',
    benefits: 'Improved pickup and less clutch slippage.'
  },
  {
    icon: Compass,
    title: 'Wheel Alignment',
    description: 'Precision alignment and balancing for stable steering and even tire wear.',
    benefits: 'Better handling, mileage, and tire life.'
  },
  {
    icon: Wrench,
    title: 'General Mechanical Work',
    description: 'End-to-end mechanical support for Indian hatchbacks, sedans, and SUVs.',
    benefits: 'One reliable workshop for all essential repairs.'
  },
  {
    icon: ShieldCheck,
    title: 'Insurance Repair Assistance',
    description: 'Guidance for claim-ready repair documentation and insurance support.',
    benefits: 'Less paperwork stress and quicker claim coordination.'
  },
  {
    icon: Truck,
    title: 'Pickup & Drop Service',
    description: 'Convenient vehicle pickup and delivery for busy professionals and families.',
    benefits: 'No schedule disruption while your car gets serviced.'
  }
];

export const reasons = [
  'Better pricing than many authorized service centers',
  'Faster turnaround with clear delivery timelines',
  'Genuine parts and trusted replacement options',
  'Honest diagnosis with transparent explanations',
  'Skilled technicians for multi-brand Indian cars',
  'Personalized support from a customer-friendly team',
  'Strong local reputation and repeat customers',
  'Emergency help available when urgent repairs are needed'
];

export const howItWorks = [
  {
    step: '01',
    title: 'Call / WhatsApp',
    description: 'Share your car issue, model, and preferred service time.'
  },
  {
    step: '02',
    title: 'Bring Car or Pickup Arranged',
    description: 'Visit the workshop or book convenient pickup & drop support.'
  },
  {
    step: '03',
    title: 'Repair & Delivery',
    description: 'Approve estimate, get quality repairs, and receive your car on time.'
  }
];

export const galleryItems = [
  {
    title: 'Workshop Floor Delivery',
    image: '/gallery/hm-workshop-01-before.jpg',
    description: 'Vehicle handover and delivery zone after service completion.'
  },
  {
    title: 'Mechanical Repair Stage',
    image: '/gallery/hm-workshop-02-before.jpg',
    description: 'Real-time dismantling and repair progress from workshop bay.'
  },
  {
    title: 'Denting & Paint Prep Stage',
    image: '/gallery/hm-workshop-03-before.jpg',
    description: 'Bodywork preparation with filler and panel finishing process.'
  }
];

export const testimonials = [
  {
    name: 'Arun Prakash',
    place: 'Virugambakkam',
    text: 'Very honest workshop. They explained the brake issue clearly and fixed it the same day at a fair price.'
  },
  {
    name: 'Meena S',
    place: 'KK Nagar, Chennai',
    text: 'Pickup and drop was super helpful for my office schedule. Service quality is better than what I expected.'
  },
  {
    name: 'Ravi Kumar',
    place: 'Saligramam',
    text: 'I gave my Hyundai for denting and painting. Finish looked clean and close to original factory color.'
  },
  {
    name: 'Naveen Raj',
    place: 'Vadapalani',
    text: 'Good local garage with skilled mechanics. They fixed my AC cooling issue quickly without overcharging.'
  },
  {
    name: 'Muralee G',
    place: 'Chennai',
    text: 'They gave me a clear estimate and timeline before starting. Work was honest, neat, and delivered as promised.'
  },
  {
    name: 'Sathish Babu',
    place: 'Arcot Road',
    text: 'Regularly service my used car here. Fast delivery, genuine advice, and consistently good customer care.'
  }
];

export const faqs = [
  {
    question: 'Do you service Maruti, Hyundai, Tata, and Mahindra?',
    answer: 'Yes. HM Car Care is a multi-brand workshop focused on Indian cars including popular hatchbacks, sedans, and SUVs.'
  },
  {
    question: 'Do you use genuine parts?',
    answer: 'Yes. Genuine parts are used whenever available, with transparent guidance on options based on your budget.'
  },
  {
    question: 'How long does a regular service take?',
    answer: 'Most periodic services are completed the same day. Major repairs may take longer based on parts and work scope.'
  },
  {
    question: 'Is pickup and drop available?',
    answer: 'Yes. Pickup and drop support is available for customer convenience in and around Chennai serviceable areas.'
  },
  {
    question: 'Do you provide warranty support?',
    answer: 'Selected parts and repair jobs include warranty support. Warranty details are explained during job confirmation.'
  },
  {
    question: 'Will I get a cost estimate before repair?',
    answer: 'Absolutely. Diagnosis and estimate are shared before final repair approval so you can decide confidently.'
  }
];

export const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' }
];
