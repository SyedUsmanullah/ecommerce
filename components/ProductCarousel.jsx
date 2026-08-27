'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from './Icons';
import { sliderProducts } from '@/data/siteData';

export default function ProductCarousel() {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8 * dir;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-8xl px-3 pt-14 md:px-6 md:pt-20">
      <div className="relative">
        {/* prev (desktop) */}
        <button
          aria-label="Previous"
          onClick={() => scrollBy(-1)}
          className="absolute -left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-md transition hover:bg-cream md:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 md:gap-5"
        >
          {sliderProducts.map((p) => (
            <article
              key={p.name}
              className="group relative w-[46%] flex-none snap-start sm:w-[32%] lg:w-[23%]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 32vw, 23vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4">
                  <p className="text-[12px] uppercase tracking-wide2 text-white">
                    {p.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/80">{p.price}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* next (desktop) */}
        <button
          aria-label="Next"
          onClick={() => scrollBy(1)}
          className="absolute -right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-md transition hover:bg-cream md:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* mobile controls */}
      <div className="mt-4 flex justify-center gap-3 md:hidden">
        <button
          aria-label="Previous"
          onClick={() => scrollBy(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          aria-label="Next"
          onClick={() => scrollBy(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
