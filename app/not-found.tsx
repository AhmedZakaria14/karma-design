import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-paper px-6 text-center text-ink">
      <p className="text-xs tracking-[0.28em] uppercase text-umber">404</p>
      <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-light">
        Space Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The architectural page or project archive entry you requested could not be located.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex min-h-[46px] items-center border border-ink/30 px-7 py-3 text-xs tracking-[0.22em] uppercase text-ink transition-colors hover:border-umber hover:text-umber"
      >
        Return Home
      </Link>
    </section>
  );
}
