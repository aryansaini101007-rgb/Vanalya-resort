import Image from "next/image";

const wildlifeHighlights = [
  {
    id: "rajaji-birds",
    label: "Native Avifauna",
    title: "Birds of Rajaji",
    description:
      "The sal and foothill forests around Rajaji National Park support diverse native and migratory birds, including hornbills and woodland songbirds.",
    src: "/assets/images/wildlife/rajaji-great-hornbill.webp",
    alt: "Great hornbill perched naturally on a forest branch in India",
    objectPosition: "object-center",
  },
  {
    id: "asian-elephants",
    label: "Shiwalik Corridor",
    title: "Asian Elephants",
    description:
      "Wild Asian elephants inhabit the forested corridors and seasonal riverbeds of the Rajaji National Park region in Uttarakhand.",
    src: "/assets/images/wildlife/rajaji-asian-elephants.webp",
    alt: "Herd of wild Asian elephants walking through forest grassland in Uttarakhand",
    objectPosition: "object-center",
  },
  {
    id: "indian-leopards",
    label: "Elusive Wildlife",
    title: "Indian Leopards",
    description:
      "Indian leopards roam the quieter hill forests and rocky valleys of the region, moving mostly around dawn and dusk.",
    src: "/assets/images/wildlife/rajaji-indian-leopard.webp",
    alt: "Indian leopard resting quietly on a sturdy forest tree branch",
    objectPosition: "object-top",
  },
  {
    id: "deer",
    label: "Forest Clearings",
    title: "Deer",
    description:
      "Spotted deer and foothill herbivores are often associated with open grassland edges and shaded woodland clearings.",
    src: "/assets/images/wildlife/rajaji-spotted-deer.webp",
    alt: "Spotted deer grazing calmly inside a sunlit Indian forest clearing",
    objectPosition: "object-center",
  },
] as const;

export function WildlifeSection() {
  return (
    <section
      aria-label="Wildlife of the Rajaji Region"
      className="border-t border-charcoal/10 bg-[#FAF7EB] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
          <p className="text-xs tracking-[0.2em] uppercase text-walnut font-medium">
            Around Rajaji National Park
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-charcoal leading-tight">
            Wildlife of the Region
          </h2>
          <p className="text-sm sm:text-base text-earth leading-relaxed">
            The forests and valleys surrounding Rajaji National Park are home to
            remarkable foothill wildlife. Sightings are never guaranteed and
            depend on season, weather and natural forest movement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {wildlifeHighlights.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-2xl overflow-hidden bg-ivory border border-charcoal/10 shadow-[0_8px_28px_rgba(16,29,21,0.06)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-parchment">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover ${item.objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                />
              </div>

              <div className="p-5 space-y-2 flex-1 flex flex-col">
                <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-olive">
                  {item.label}
                </p>
                <h3 className="font-serif text-xl font-normal text-charcoal leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-earth leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
