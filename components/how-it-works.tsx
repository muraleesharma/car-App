import { howItWorks } from '@/lib/data';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function HowItWorksSection() {
  return (
    <section className="section-padding bg-zinc-950">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Quick 3-Step Service Journey"
            description="Simple process designed for busy car owners who need reliable work and predictable timelines."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {howItWorks.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.1}>
              <div className="rounded-2xl border border-white/10 bg-card p-6">
                <p className="text-4xl font-bold text-accent">{item.step}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-zinc-300">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
