import { galleryItems, type MediaAsset } from "@/config/content";

export type GalleryFilterCategory =
  | "Villas"
  | "Pool & Waterfall"
  | "Forest & Grounds"
  | "Dining"
  | "Experiences";

export interface GalleryPageItem {
  id: string;
  title: string;
  category: GalleryFilterCategory;
  image: MediaAsset;
}

const bySrc = (filename: string) =>
  galleryItems.find((item) => item.image.src.endsWith(`/${filename}`));

function mapCategory(
  item: (typeof galleryItems)[number]
): GalleryFilterCategory {
  const src = item.image.src.toLowerCase();
  const title = item.title.toLowerCase();

  if (
    src.includes("dining") ||
    src.includes("kitchen") ||
    src.includes("chef") ||
    src.includes("roti") ||
    src.includes("curry") ||
    src.includes("raita") ||
    src.includes("salad") ||
    src.includes("rice") ||
    src.includes("sabzi") ||
    src.includes("chutney")
  ) {
    return "Dining";
  }

  if (src.includes("waterfall") || src.includes("pool") || src.includes("plunge")) {
    return "Pool & Waterfall";
  }

  if (
    src.includes("yoga") ||
    src.includes("badminton") ||
    src.includes("picnic") ||
    title.includes("yoga") ||
    title.includes("badminton") ||
    title.includes("picnic")
  ) {
    return "Experiences";
  }

  if (
    src.includes("cottage") ||
    src.includes("veranda") ||
    src.includes("suite") ||
    src.includes("robe") ||
    src.includes("tea-kettle") ||
    src.includes("pantry") ||
    src.includes("rattan")
  ) {
    return "Villas";
  }

  return "Forest & Grounds";
}

/**
 * Curated opening photos following Vanalya Gallery.pdf Page 2.
 *
 * Includes the newly supplied authentic villa bedroom photo at #3.
 */
const featuredItems: GalleryPageItem[] = [
  {
    id: "gal-waterfall",
    title: "Seasonal Waterfall Access",
    category: "Pool & Waterfall",
    image: {
      src: "/assets/images/resort/vanalya-seasonal-waterfall.webp",
      alt: "Seasonal waterfall access at Vanalya Farm Stay",
      caption: "Seasonal Waterfall Access",
      isTemporary: false,
    },
  },
  {
    id: "gal-pool-views",
    title: "Pool with Forest Views",
    category: "Pool & Waterfall",
    image: {
      src: "/assets/images/resort/vanalya-pool-misty-hills-view.webp",
      alt: "Outdoor pool overlooking forested hills",
      caption: "Pool with Forest Views",
      isTemporary: false,
    },
  },
  {
    id: "gal-villa-bedroom",
    title: "Inside a Villa Bedroom",
    category: "Villas",
    image: {
      src: "/assets/images/resort/vanalya-villa-bedroom-interior.webp",
      alt: "Warm villa bedroom interior with king-size bed, timber ceiling, cane seating, and forest-facing window",
      caption: "Inside a Villa Bedroom",
      isTemporary: false,
    },
  },
  {
    id: "gal-shiwalik-hills",
    title: "The Shiwalik Hills",
    category: "Forest & Grounds",
    image: {
      src: "/assets/images/resort/vanalya-shiwalik-hills-daylight.webp",
      alt: "Forested Shiwalik hills seen in daylight from Vanalya Farm Stay",
      caption: "The Shiwalik Hills",
      isTemporary: false,
    },
  },
  {
    id: "gal-dining-vanalya",
    title: "Dining at Vanalya",
    category: "Dining",
    image: {
      src: "/assets/images/resort/vanalya-forest-dining-spread.webp",
      alt: "Meal with curries, rotis and salad",
      caption: "Dining at Vanalya",
      isTemporary: false,
    },
  },
  {
    id: "gal-forest-cottage",
    title: "Forest Cottage",
    category: "Villas",
    image: {
      src: "/assets/images/resort/vanalya-cottage-exterior-front.webp",
      alt: "Front exterior of a forest cottage with a wooden verandah at Vanalya Farm Stay",
      caption: "Forest Cottage",
      isTemporary: false,
    },
  },
  {
    id: "gal-time-verandah",
    title: "Time on the Verandah",
    category: "Villas",
    image: {
      src: "/assets/images/resort/vanalya-wooden-veranda-chairs.webp",
      alt: "Shaded wooden verandah with woven chairs facing the trees",
      caption: "Time on the Verandah",
      isTemporary: false,
    },
  },
  {
    id: "gal-suite-bathroom",
    title: "Suite Bathroom",
    category: "Villas",
    image: {
      src: "/assets/images/resort/vanalya-suite-bathroom-interior.webp",
      alt: "Tiled suite bathroom with wooden vanity, mirror and walk-in shower",
      caption: "Suite Bathroom",
      isTemporary: false,
    },
  },
  {
    id: "gal-walk-trees",
    title: "A Walk Among the Trees",
    category: "Forest & Grounds",
    image: {
      src: "/assets/images/resort/vanalya-forest-stone-path.webp",
      alt: "Shaded stone pathway winding through tall forest trees",
      caption: "A Walk Among the Trees",
      isTemporary: false,
    },
  },
  {
    id: "gal-picnic-pond",
    title: "A Picnic by the Pond",
    category: "Experiences",
    image: {
      src: "/assets/images/resort/vanalya-lawn-picnic-ducks.webp",
      alt: "Picnic blanket set on the lawn beside the duck pond",
      caption: "A Picnic by the Pond",
      isTemporary: false,
    },
  },
  {
    id: "gal-vanalya-above",
    title: "Vanalya from Above",
    category: "Forest & Grounds",
    image: {
      src: "/assets/images/resort/vanalya-resort-aerial-hills.webp",
      alt: "Aerial view of Vanalya Farm Stay surrounded by misty green hills",
      caption: "Vanalya from Above",
      isTemporary: false,
    },
  },
];

// Simple, accurate title fallbacks for remaining photos (deduplicated by src)
const featuredSrcs = new Set(featuredItems.map((i) => i.image.src));
const remainingItems: GalleryPageItem[] = [];

for (const item of galleryItems) {
  if (featuredSrcs.has(item.image.src)) continue;
  featuredSrcs.add(item.image.src);
  remainingItems.push({
    id: item.id,
    title: item.title,
    category: mapCategory(item),
    image: item.image,
  });
}

// Keep "bySrc" referenced cleanly in case needed later
void bySrc;

export const galleryPageItems: GalleryPageItem[] = [
  ...featuredItems,
  ...remainingItems,
];
