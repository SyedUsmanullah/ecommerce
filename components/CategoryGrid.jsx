import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/data/siteData';

export default function CategoryGrid() {
  return (
    <section id="categories" className="mx-auto max-w-8xl px-3 pt-16 md:px-6 md:pt-24">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {categories.map((cat) => (
          <Link key={cat.title} href={cat.href} className="group block">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream">
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <p className="py-4 text-center font-sans text-[11px] tracking-wide3 text-ink md:text-xs">
              {cat.title}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
