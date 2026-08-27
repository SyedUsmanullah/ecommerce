'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  MenuIcon,
  SearchIcon,
  UserIcon,
  HeartIcon,
  BagIcon,
  CloseIcon,
  ShellMotif,
} from './Icons';
import { navLinks } from '@/data/siteData';

function Wordmark({ small = false }) {
  return (
    <Link href="/" className="flex flex-col items-center leading-none" aria-label="AFROZEH home">
      <ShellMotif className={small ? 'mb-0.5 h-3 w-6 text-ink' : 'mb-1 h-4 w-8 text-ink'} />
      <span
        className={`font-serif font-medium tracking-brand text-ink ${
          small ? 'text-xl' : 'text-2xl md:text-[28px]'
        }`}
      >
        AFROZEH
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock scroll when the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const iconBtn =
    'text-ink/80 transition-colors hover:text-ink focus:outline-none';

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-8xl grid-cols-3 items-center px-4 md:h-20 md:px-8">
        {/* Left: menu */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className={iconBtn}
          >
            <MenuIcon className="h-5 w-5 md:h-6 md:w-6" />
          </button>
          <button aria-label="Search" className={`hidden md:block ${iconBtn}`}>
            <SearchIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Center: wordmark */}
        <div className="flex justify-center">
          <Wordmark />
        </div>

        {/* Right: account / search / wishlist / bag */}
        <div className="flex items-center justify-end gap-4 md:gap-5">
          <button aria-label="Account" className={`hidden sm:block ${iconBtn}`}>
            <UserIcon className="h-5 w-5" />
          </button>
          <button aria-label="Search" className={`md:hidden ${iconBtn}`}>
            <SearchIcon className="h-5 w-5" />
          </button>
          <button aria-label="Wishlist" className={`relative ${iconBtn}`}>
            <HeartIcon className="h-5 w-5" />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[9px] text-white">
              0
            </span>
          </button>
          <button aria-label="Cart" className={`relative ${iconBtn}`}>
            <BagIcon className="h-5 w-5" />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[9px] text-white">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Slide-in navigation drawer */}
      <div
        className={`fixed inset-0 z-50 transition ${
          open ? 'visible' : 'invisible'
        }`}
        aria-hidden={!open}
      >
        {/* overlay */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* panel */}
        <nav
          className={`absolute left-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
            <Wordmark small />
            <button aria-label="Close menu" onClick={() => setOpen(false)} className={iconBtn}>
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <ul className="flex flex-col px-2 py-4">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3.5 font-sans text-sm uppercase tracking-wide2 text-ink/80 transition-colors hover:bg-cream hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-black/5 px-6 py-5">
            <div className="flex items-center gap-5 text-ink/70">
              <button aria-label="Account" className={iconBtn}>
                <UserIcon className="h-5 w-5" />
              </button>
              <button aria-label="Search" className={iconBtn}>
                <SearchIcon className="h-5 w-5" />
              </button>
              <button aria-label="Wishlist" className={iconBtn}>
                <HeartIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
