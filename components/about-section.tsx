import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-black">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="About HM Car Care"
            title="Local Expertise, Transparent Repairs, and Customer-First Service"
            description="HM Car Care is a trusted local workshop in Virugambakkam delivering reliable multi-brand service for Indian cars. We focus on quality repairs without dealership-level costs, clear communication before every job, and practical solutions tailored to your driving needs."
            align="left"
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-8 grid gap-4 text-zinc-300 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card-glass">
            <h3 className="text-lg font-semibold text-white">Established Local Workshop</h3>
            <p className="mt-2 text-sm leading-relaxed">
              Years of dependable service with strong trust among families, professionals, and daily commuters in Chennai.
            </p>
          </div>
          <div className="card-glass">
            <h3 className="text-lg font-semibold text-white">Skilled Multi-Brand Mechanics</h3>
            <p className="mt-2 text-sm leading-relaxed">
              Experienced technicians for hatchbacks, sedans, and SUVs from leading Indian and popular brands.
            </p>
          </div>
          <div className="card-glass">
            <h3 className="text-lg font-semibold text-white">Transparent & Personalized Care</h3>
            <p className="mt-2 text-sm leading-relaxed">
              Honest diagnosis, upfront estimate, and customer-friendly guidance so you stay informed at every step.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
