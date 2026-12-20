import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[75dvh] flex items-center justify-center px-6 py-32">
      <div className="max-w-lg text-center space-y-6">
        <p className="text-xs tracking-[0.2em] uppercase text-earth">404</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
          This clearing could not be found.
        </h1>
        <p className="text-sm text-earth leading-relaxed">
          The page you are looking for may have moved or is not part of this
          retreat.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-forest text-ivory px-7 py-3.5 text-sm font-medium hover:bg-forest-deep transition-colors"
          >
            Return to Vanalya
          </Link>
        </div>
      </div>
    </section>
  );
}
