import Image from "next/image";
import { atlasIllustrations } from "@/config/content";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative paper-surface pt-36 pb-16 lg:pt-44 lg:pb-24 border-b border-charcoal/10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -right-8 w-48 sm:w-64 aspect-square opacity-35 atlas-illustration"
      >
        <Image
          src={atlasIllustrations.salBranch}
          alt=""
          fill
          sizes="256px"
          className="object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium mb-4">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-charcoal max-w-3xl leading-[1.06]">
          {title}
        </h1>
        <p className="mt-6 text-base lg:text-lg text-earth max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
