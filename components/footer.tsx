import { quickLinks } from '@/lib/data';
import { siteConfig } from '@/lib/site';
import Link from 'next/link';
import { SiteLogo } from './site-logo';
import { landingPages } from '@/lib/routes';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pb-24 pt-12 md:pb-8">
      <div className="container-default grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <SiteLogo className="h-16 w-16 rounded-full border border-white/20 bg-black/40 p-1 sm:h-20 sm:w-20" />
            <h3 className="text-lg font-semibold text-white">HM Car Care</h3>
          </div>
          <p className="mt-3 max-w-sm text-sm text-zinc-400">{siteConfig.address}</p>
          <p className="mt-1 text-sm text-zinc-400">{siteConfig.hours}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-300">Service Pages</h4>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            {landingPages.slice(0, 5).map((page) => (
              <li key={page.slug}>
                <Link className="hover:text-white" href={`/${page.slug}`}>
                  {page.h1}
                </Link>
              </li>
            ))}
            <li>
              <Link className="hover:text-white" href="/blog">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-300">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link className="hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-300">Connect</h4>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            <li>
              <Link className="hover:text-white" href={siteConfig.mapLink} target="_blank" rel="noreferrer" data-track="maps_click">
                Map
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href={siteConfig.whatsappLink} target="_blank" rel="noreferrer" data-track="whatsapp_click">
                WhatsApp
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href={siteConfig.phoneLink} data-track="call_click">
                {siteConfig.phoneDisplay}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-default mt-8 border-t border-white/10 pt-5 text-xs text-zinc-500">
        © {new Date().getFullYear()} HM Car Care. All rights reserved.
        <p className="mt-2 text-zinc-400">
          Designed &amp; Developed by{' '}
          <Link
            href="https://muralee.co.in/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-red-300 underline-offset-4 transition hover:text-red-200 hover:underline"
          >
            Muralee G (muralee.co.in)
          </Link>
        </p>
      </div>
    </footer>
  );
}
