import Image from 'next/image';
import { ChevronDown } from './Icons';
import { hero } from '@/data/siteData';

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[62vh] min-h-[420px] w-full overflow-hidden bg-sand md:h-[86vh]">
        <Image
          src={hero.image}
          alt="Afrozeh Summer 24/25 — muted muse"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* soft scrim for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/25 via-transparent to-black/10" />

        {/* Text block — right / center */}
        <div className="absolute inset-0 mx-auto flex max-w-8xl items-center px-6 md:px-14">
          <div className="ml-auto max-w-md text-right text-white">
            <p className="mb-3 text-[11px] font-light tracking-brand md:text-xs">
              {hero.eyebrow}
            </p>
            <h1 className="font-serif text-5xl italic leading-none drop-shadow-sm md:text-7xl">
              {hero.title}
            </h1>
            <p className="mt-5 text-[11px] tracking-brand md:text-sm">
              {hero.cta}
            </p>
            <span className="mt-4 block h-px w-24 bg-white/70 ml-auto" />
          </div>
        </div>

        {/* pagination dots */}
        <div className="absolute bottom-6 right-6 flex items-center gap-2 md:right-14">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full bg-white transition-all ${
                i === 0 ? 'w-6' : 'w-1.5 opacity-60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* scroll-down button overlapping the hero bottom edge */}
      <a
        href="#categories"
        aria-label="Scroll to collections"
        className="absolute -bottom-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-md transition-transform hover:translate-y-0.5"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  );
}
