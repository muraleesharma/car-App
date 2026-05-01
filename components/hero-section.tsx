import { trustBadges } from '@/lib/data';
import { siteConfig } from '@/lib/site';
import { CheckCircle2, MapPin, MessageCircle, Wrench } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from './reveal';

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1920&q=80"
          alt="Premium automotive workshop"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-black/95" />
      </div>

      <div className="container-default py-20 sm:py-24 lg:py-28">
        <Reveal>
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-zinc-200">
              <Wrench className="h-3.5 w-3.5 text-accent" />
              Trusted Local Multi-Brand Workshop in Virugambakkam
            </div>
            <h1 className="text-balance text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Trusted Car Service &amp; Repair in Virugambakkam, Chennai
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl">
              Affordable, Honest &amp; Professional Multi-Brand Car Care for Indian Cars.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#contact" className="btn-primary">
                Book Service
              </Link>
              <Link
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                data-track="whatsapp_click"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Now
              </Link>
              <Link href={siteConfig.mapLink} target="_blank" rel="noreferrer" className="btn-secondary" data-track="maps_click">
                <MapPin className="h-4 w-4" />
                Get Directions
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map((badge) => (
            <div
              key={badge}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-zinc-200"
            >
              <CheckCircle2 className="h-4 w-4 text-accent" />
              {badge}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
