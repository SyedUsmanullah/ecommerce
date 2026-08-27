'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail('');
  };

  return (
    <section className="mt-20 bg-ink text-white md:mt-28">
      <div className="mx-auto max-w-2xl px-6 py-16 text-center md:py-20">
        <p className="text-[11px] tracking-brand text-white/60">KEEP ME UPDATED</p>
        <h2 className="mt-4 font-serif text-4xl tracking-wide2 md:text-5xl">NEWSLETTER</h2>
        <p className="mx-auto mt-4 max-w-md text-sm font-light text-white/60">
          Subscribe to us and get exclusive access to new arrivals, exciting offers and updates.
        </p>

        {done ? (
          <p className="mt-8 text-sm tracking-wide2 text-white/90">
            Thank you for subscribing ✦
          </p>
        ) : (
          <form
            onSubmit={submit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-mail"
              className="w-full border border-white/25 bg-transparent px-4 py-3.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-white/60"
            />
            <button
              type="submit"
              className="whitespace-nowrap bg-white px-8 py-3.5 text-[11px] uppercase tracking-wide3 text-ink transition-colors hover:bg-white/85"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
