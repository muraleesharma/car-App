'use client';

import { siteConfig } from '@/lib/site';
import { navItems } from '@/lib/data';
import { Menu, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { SiteLogo } from './site-logo';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="container-default flex h-20 items-center justify-between">
        <Link
          href="#home"
          className="group inline-flex items-center gap-2 rounded-2xl border border-red-500/35 bg-gradient-to-r from-red-500/20 to-white/5 px-2.5 py-1.5 font-semibold text-white shadow-[0_0_24px_rgba(220,38,38,0.22)]"
        >
          <SiteLogo className="h-14 w-14 rounded-full border border-red-400/50 bg-black/50 p-1 shadow-[0_0_16px_rgba(220,38,38,0.45)] sm:h-16 sm:w-16" />
          <span className="bg-gradient-to-r from-white to-red-300 bg-clip-text text-xl tracking-wide text-transparent sm:text-2xl">
            HM Car Care
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href={siteConfig.phoneLink}
            className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
            data-track="call_click"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="inline-flex items-center justify-center rounded-md border border-white/10 p-2 text-zinc-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-black/95 md:hidden">
          <nav className="container-default flex flex-col gap-3 py-4 text-sm text-zinc-300">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="py-1" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link
              href={siteConfig.phoneLink}
              className="mt-2 inline-flex w-fit items-center rounded-full bg-accent px-4 py-2 font-semibold text-white"
              onClick={() => setOpen(false)}
              data-track="call_click"
            >
              Call HM Car Care
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
