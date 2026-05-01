'use client';

import { FormEvent, useState } from 'react';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

interface FormState {
  name: string;
  phone: string;
  carModel: string;
  serviceNeeded: string;
}

const initialState: FormState = {
  name: '',
  phone: '',
  carModel: '',
  serviceNeeded: ''
};

export function ContactFormSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.gtag?.('event', 'form_submit', {
      event_category: 'lead',
      event_label: 'booking_form'
    });
    window.fbq?.('trackCustom', 'FormSubmit');
    setSubmitted(true);
    setForm(initialState);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="contact" className="section-padding bg-black">
      <div className="container-default grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Book Service"
            title="Get a Quick Service Callback"
            description="Share your details and our team will contact you shortly to confirm the best service slot."
            align="left"
          />
          <p className="mt-6 rounded-xl border border-white/10 bg-card p-4 text-sm text-zinc-300">
            This lead form is ready for backend integration. It currently shows instant success feedback for demo and launch preparation.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-card p-6 sm:p-7">
            <div className="grid gap-4">
              <div>
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  className="form-input"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="form-label">
                  Phone
                </label>
                <input
                  id="phone"
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
                  className="form-input"
                  placeholder="Mobile Number"
                />
              </div>
              <div>
                <label htmlFor="carModel" className="form-label">
                  Car Model
                </label>
                <input
                  id="carModel"
                  required
                  value={form.carModel}
                  onChange={(event) => setForm((prev) => ({ ...prev, carModel: event.target.value }))}
                  className="form-input"
                  placeholder="Example: Maruti Baleno"
                />
              </div>
              <div>
                <label htmlFor="serviceNeeded" className="form-label">
                  Service Needed
                </label>
                <textarea
                  id="serviceNeeded"
                  required
                  rows={4}
                  value={form.serviceNeeded}
                  onChange={(event) => setForm((prev) => ({ ...prev, serviceNeeded: event.target.value }))}
                  className="form-input resize-none"
                  placeholder="Tell us your issue or required service"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                Submit Booking Request
              </button>
            </div>
            {submitted ? (
              <p className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                Thank you. Your request has been received successfully. HM Car Care will contact you shortly.
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
