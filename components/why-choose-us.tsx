import { reasons } from '@/lib/data';
import { Check } from 'lucide-react';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-black bg-radial-metal">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose HM Car Care"
            title="Premium Workshop Experience Without Premium Dealership Costs"
            description="We combine pricing transparency, local trust, and technical expertise to deliver confident car ownership for Chennai customers."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal key={reason} delay={index * 0.05}>
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-card px-4 py-4 text-zinc-200">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-accent">
                  <Check className="h-4 w-4" />
                </span>
                <p>{reason}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
