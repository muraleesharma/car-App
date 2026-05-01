import { siteConfig } from '@/lib/site';

export function absoluteUrl(pathname: string) {
  const base = siteConfig.siteUrl.replace(/\/+$/, '');
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${path}`;
}

export function titleWithBrand(title: string) {
  const brand = siteConfig.name;
  if (title.toLowerCase().includes(brand.toLowerCase())) return title;
  return `${title} | ${brand}`;
}

