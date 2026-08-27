'use client';

import { useState } from 'react';
import Image from 'next/image';
import { HeartIcon } from './Icons';

export default function ProductCard({ product, priority = false }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* wishlist */}
        <button
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => setLiked((v) => !v)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-ink shadow-sm backdrop-blur transition hover:bg-white"
        >
          <HeartIcon className="h-4 w-4" filled={liked} />
        </button>

        {/* quick add — reveals on hover (desktop) */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/90 py-3 text-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-[11px] uppercase tracking-wide3 text-white">
            Add to Cart
          </span>
        </div>
      </div>

      <div className="py-4 text-center">
        <h3 className="text-[12px] uppercase tracking-wide2 text-ink md:text-[13px]">
          {product.name}
        </h3>
        <p className="mt-1.5 text-[12px] tracking-wide text-muted">{product.price}</p>
      </div>
    </div>
  );
}
