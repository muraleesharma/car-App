import { faqs } from '@/lib/data';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function FaqSection() {
  return (
    <section id="faq" className="section-padding bg-zinc-950">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Common Questions from Chennai Car Owners"
            description="Clear answers to help you book confidently with HM Car Care."
          />
        </Reveal>

        <div className="mx-auto mt-10 max-w-4xl space-y-4">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 0.05}>
              <details className="group rounded-xl border border-white/10 bg-card p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-white">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-zinc-400 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-zinc-300">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
