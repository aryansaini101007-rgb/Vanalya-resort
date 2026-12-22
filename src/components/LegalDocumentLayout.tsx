import type { ReactNode } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { BackToTopButton } from "@/components/BackToTopButton";

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: ReactNode[];
  bullets?: string[];
  trailingParagraphs?: ReactNode[];
  includeContactBlock?: boolean;
  customContactBlock?: ReactNode;
}

interface LegalDocumentLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  brandLabel?: string;
  sections: LegalSection[];
}

export function LegalDocumentLayout({
  eyebrow,
  title,
  lastUpdated,
  brandLabel,
  sections,
}: LegalDocumentLayoutProps) {
  return (
    <div className="paper-surface bg-[#FAF7EB] text-[#172D1D]">
      {/* Editorial Legal Header */}
      <header className="relative pt-32 pb-14 lg:pt-40 lg:pb-16 border-b border-[#D8CFB5] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute top-16 -right-12 w-64 h-64 opacity-15"
        >
          <Image
            src="/assets/botanical/sal-branch-sage.png"
            alt=""
            fill
            sizes="256px"
            className="object-contain"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10 space-y-4">
          <p className="text-[11px] tracking-[0.24em] uppercase text-[#68734B] font-medium">
            {eyebrow}
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.05] text-[#18351F]">
            {title}
          </h1>
          <p className="text-sm text-[#354C32]">
            {brandLabel ?? siteConfig.brand.fullName} · Last updated: {lastUpdated}
          </p>
        </div>
      </header>

      {/* Main Content + Sticky Desktop TOC / Collapsible Mobile TOC */}
      <div className="mx-auto max-w-6xl px-6 lg:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Mobile Collapsible Table of Contents */}
        <details className="lg:hidden border border-[#D8CFB5] bg-[#FAF7EB]/90 px-5 py-4">
          <summary className="cursor-pointer text-xs tracking-[0.18em] uppercase font-medium text-[#18351F]">
            Contents
          </summary>
          <nav aria-label="Document sections" className="mt-4">
            <ol className="space-y-2.5 text-sm text-[#354C32]">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="hover:text-[#18351F] underline-offset-4 hover:underline"
                  >
                    {section.number}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>

        {/* Desktop Sticky Table of Contents */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-28 border-r border-[#D8CFB5] pr-8">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#68734B] font-medium mb-4">
            Contents
          </p>
          <nav aria-label="Document sections">
            <ol className="space-y-2.5 text-[13px] leading-snug text-[#354C32]">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-block hover:text-[#18351F] underline-offset-4 hover:underline transition-colors"
                  >
                    <span className="text-[#899174] mr-2 tabular-nums">
                      {section.number}.
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* Server-Rendered Reading Column (max ~800px) */}
        <article className="lg:col-span-8 max-w-[800px] space-y-12">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 space-y-4 pb-10 border-b border-[#D8CFB5]/70 last:border-b-0 last:pb-0"
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#18351F] leading-snug">
                <span className="text-[#899174] text-lg mr-2.5 tabular-nums">
                  {section.number}.
                </span>
                {section.title}
              </h2>

              {section.paragraphs?.map((text, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.82] text-[#262D28]/90"
                >
                  {text}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pl-5 list-disc marker:text-[#899174] text-[15px] leading-[1.75] text-[#262D28]/90">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {section.trailingParagraphs?.map((text, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.82] text-[#262D28]/90"
                >
                  {text}
                </p>
              ))}

              {section.customContactBlock}

              {section.includeContactBlock && (
                <address className="not-italic mt-4 border-l-2 border-[#C9B58A] pl-5 py-1 space-y-2 text-[15px] leading-relaxed text-[#172D1D]">
                  <p className="font-serif text-xl text-[#18351F]">
                    {siteConfig.brand.fullName}
                  </p>
                  <p>
                    {siteConfig.address.fullLines.join(", ")}
                  </p>
                  <p>
                    Primary Contact:{" "}
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-medium underline underline-offset-4 hover:text-[#354C32]"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    Alternate Contact:{" "}
                    <a
                      href={siteConfig.contact.alternatePhoneHref}
                      className="font-medium underline underline-offset-4 hover:text-[#354C32]"
                    >
                      {siteConfig.contact.alternatePhoneDisplay}
                    </a>
                  </p>
                  <p>
                    WhatsApp:{" "}
                    <a
                      href={siteConfig.contact.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline underline-offset-4 hover:text-[#354C32]"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </p>
                </address>
              )}
            </section>
          ))}

          <div className="pt-6 border-t border-[#D8CFB5]">
            <BackToTopButton variant="light" />
          </div>
        </article>
      </div>
    </div>
  );
}
