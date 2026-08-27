import Image from 'next/image';
import { featured } from '@/data/siteData';

export default function FeatureSection() {
  return (
    <section className="mx-auto max-w-8xl px-6 py-20 md:px-10 md:py-28">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Images — main with a smaller overlapping detail shot */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-[86%] overflow-hidden bg-cream">
            <Image
              src={featured.image}
              alt={featured.name}
              fill
              sizes="(max-width: 768px) 86vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 right-0 hidden aspect-[3/4] w-[42%] overflow-hidden border-4 border-white bg-cream shadow-xl md:block">
            <Image
              src={featured.imageAlt}
              alt={`${featured.name} detail`}
              fill
              sizes="20vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Copy */}
        <div className="max-w-md">
          <h2 className="font-serif text-4xl tracking-wide2 text-ink md:text-5xl">
            {featured.name}
          </h2>
          <span className="mt-5 mb-6 block h-px w-16 bg-ink/30" />
          <p className="text-sm font-light leading-7 text-muted">{featured.body}</p>
          <a href="#bridals" className="btn-ink mt-8">
            {featured.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
