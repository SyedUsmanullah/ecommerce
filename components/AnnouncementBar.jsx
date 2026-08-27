'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from './Icons';
import { announcements } from '@/data/siteData';

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const count = announcements.length;

  const go = (dir) => setIndex((i) => (i + dir + count) % count);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 4000);
    return () => clearInterval(t);
  }, [count]);

  return (
    <div className="bg-ink text-white/90">
      <div className="mx-auto flex h-9 max-w-8xl items-center justify-center gap-6 px-4">
        <button
          aria-label="Previous announcement"
          onClick={() => go(-1)}
          className="text-white/60 transition-colors hover:text-white"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <p
          key={index}
          className="animate-fadeUp select-none text-center text-[10px] font-light tracking-wide2 sm:text-[11px]"
        >
          {announcements[index]}
        </p>

        <button
          aria-label="Next announcement"
          onClick={() => go(1)}
          className="text-white/60 transition-colors hover:text-white"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
