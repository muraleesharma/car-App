import { testimonials } from '@/lib/data';
import { Quote } from 'lucide-react';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding bg-zinc-950">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Customer Testimonials"
            title="What Chennai Car Owners Say About HM Car Care"
            description="Built on local trust, repeat customers, and service quality that keeps people coming back."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.06}>
              <figure className="h-full rounded-2xl border border-white/10 bg-card p-6">
                <Quote className="h-6 w-6 text-accent" />
                <blockquote className="mt-4 text-zinc-200">“{review.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-zinc-400">
                  <span className="font-semibold text-white">{review.name}</span> · {review.place}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
