import { galleryItems } from '@/lib/data';
import Image from 'next/image';
import { Reveal } from './reveal';
import { SectionHeading } from './section-heading';

export function GallerySection() {
  return (
    <section id="gallery" className="section-padding bg-black">
      <div className="container-default">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="HM Car Care Workshop Gallery"
            description="Real photos from our workshop so customers can view our service quality and working environment."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {galleryItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="group overflow-hidden rounded-2xl border border-white/10 bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-zinc-300">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
