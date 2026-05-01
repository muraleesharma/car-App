import Link from 'next/link';

export function FloatingBookingCta() {
  return (
    <Link
      href="#contact"
      className="fixed bottom-6 right-6 z-40 hidden animate-pulse rounded-full border border-red-500/50 bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-105 hover:animate-none md:inline-flex"
    >
      Book Service
    </Link>
  );
}
