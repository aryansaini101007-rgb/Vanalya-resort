import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="paper-surface min-h-[75dvh] flex items-center justify-center px-6 py-32">
      <div className="max-w-lg text-center space-y-6">
        <div className="flex justify-center">
          <Image
            src={siteConfig.brand.logoDarkTransparent}
            alt="Vanalya Farm Stay"
            width={120}
            height={62}
            className="h-14 w-auto object-contain opacity-90"
          />
        </div>
        <p className="text-xs tracking-[0.2em] uppercase text-earth">404</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
          This clearing could not be found.
        </h1>
        <p className="text-sm text-earth leading-relaxed">
          The page you are looking for may have moved or is not part of this
          retreat.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-forest text-ivory px-7 py-3.5 text-sm font-medium hover:bg-forest-deep transition-colors"
          >
            Return Home
          </Link>
          <Link
            href="/reservations"
            className="inline-flex items-center justify-center rounded-full border border-forest/35 text-forest px-7 py-3.5 text-sm font-medium hover:bg-forest hover:text-ivory transition-colors"
          >
            Reservations
          </Link>
        </div>
      </div>
    </section>
  );
}
