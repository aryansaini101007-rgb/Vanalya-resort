/**
 * Central content & asset configuration for Vanalya Farm Stay.
 * All photography, video, botanical artwork, and copy can be updated here independently.
 */

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
  isTemporary?: boolean;
}

export interface AccommodationItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  specs?: {
    carpetArea: string;
    superArea: string;
    bed: string;
    maxGuests: string;
  };
  image: MediaAsset;
}

export interface StayCardItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  image: MediaAsset;
  objectPosition?: string;
  ctaLabel?: string;
}

export interface WildernessMarker {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  xPercent: number;
  yPercent: number;
  image: MediaAsset;
  href: string;
}

export interface ExperienceRowItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: MediaAsset;
}

export interface ExperienceItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  timing: string;
  illustration: string;
  illustrationAlt: string;
  image: MediaAsset;
}

export interface StepInsideSpace {
  id: string;
  label: string;
  caption: string;
  image: MediaAsset;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface MomentCard {
  id: string;
  title: string;
  note: string;
  tag: string;
  image: MediaAsset;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Architecture" | "Forest" | "Interiors" | "Evenings";
  aspect: "landscape" | "portrait" | "wide";
  image: MediaAsset;
}

export const heroVideoConfig = {
  desktopWebm: "/assets/videos/hero-desktop.webm",
  desktopVideo: "/assets/videos/hero-desktop.mp4",
  mobileWebm: "/assets/videos/hero-mobile.webm",
  mobileVideo: "/assets/videos/hero-mobile.mp4",
  desktopPoster: "/assets/videos/hero-poster.webp",
  mobilePoster: "/assets/videos/hero-poster.webp",
};

export const atlasIllustrations = {
  salBranch: "/assets/botanical/sal-branch.jpg",
  hornbill: "/assets/wildlife/hornbill-branch.jpg",
  spottedDeer: "/assets/wildlife/spotted-deer.jpg",
  shiwalikAtlas: "/assets/illustrations/shiwalik-atlas.jpg",
  brassLantern: "/assets/illustrations/brass-lantern.jpg",
};

export const mediaAssets = {
  hero: {
    src: "/assets/images/resort/vanalya-resort-aerial-hills.webp",
    alt: "Aerial view of Vanalya Farm Stay nestled in the green forest foothills with misty Shiwalik hills in the background",
    caption: "Sanctuary at first light",
    isTemporary: false,
  },
  intro: {
    src: "/assets/images/resort/vanalya-stone-walkway-grounds.webp",
    alt: "Hand-built stone terraced walkway bordered by palms and forest greenery at Vanalya Farm Stay",
    caption: "Stone pathways across the resort grounds",
    isTemporary: false,
  },
  cinematic: {
    src: "/assets/images/resort/vanalya-resort-twilight-aerial.webp",
    alt: "Twilight aerial view of Vanalya Farm Stay illuminated warmly amid the surrounding forest canopy",
    caption: "Dusk over the Shiwalik ridge",
    isTemporary: false,
  },
} satisfies Record<string, MediaAsset>;

export const accommodations: AccommodationItem[] = [
  {
    id: "canopy-villas",
    slug: "canopy-villas",
    title: "The Canopy Villas",
    category: "PRIVATE FOREST 1BHK VILLA",
    summary:
      "Spend slow mornings on your verandah, enjoy the forest air and retreat to the warm comfort of your own villa.",
    description:
      "Spend slow mornings on your verandah, enjoy the forest air and retreat to the warm comfort of your own villa.",
    features: [
      "Private timber verandah",
      "Indoor-outdoor rain shower",
      "Teak furnishings and linen",
      "Butler service on request",
    ],
    specs: {
      carpetArea: "384 sq. ft. carpet area",
      superArea: "576 sq. ft. super area",
      bed: "King-size bed",
      maxGuests: "2 adults and 2 children",
    },
    image: {
      src: "/assets/images/resort/vanalya-cottage-exterior-front.webp",
      alt: "Forest villa with a timber verandah at Vanalya Farm Stay",
      caption: "Canopy Villa Verandah",
      isTemporary: false,
    },
  },
  {
    id: "riverstone-pavilions",
    slug: "riverstone-pavilions",
    title: "Riverstone Pavilions",
    category: "PRIVATE GARDEN 1BHK VILLA",
    summary:
      "Wake in a quiet garden setting. Cool stone textures and shaded seating make this 1BHK villa a lovely retreat after a day outdoors.",
    description:
      "Wake in a quiet garden setting. Cool stone textures and shaded seating make this 1BHK villa a lovely retreat after a day outdoors.",
    features: [
      "Hand-carved stone soaking bath",
      "Private courtyard seating",
      "Natural airflow and forest views",
      "Selection of herbal teas",
    ],
    specs: {
      carpetArea: "384 sq. ft. carpet area",
      superArea: "576 sq. ft. super area",
      bed: "King-size bed",
      maxGuests: "2 adults and 2 children",
    },
    image: {
      src: "/assets/images/resort/vanalya-cottage-exterior-side.webp",
      alt: "Garden 1BHK villa with shaded verandah at Vanalya Farm Stay",
      caption: "Riverstone Garden Verandahs",
      isTemporary: false,
    },
  },
];

export const stayCards: StayCardItem[] = [
  {
    id: "stay-canopy",
    title: "The Canopy Villas",
    subtitle: "Wake to green views and enjoy your morning tea outdoors.",
    href: "/accommodation",
    image: accommodations[0].image,
  },
  {
    id: "stay-bedrooms",
    title: "Restful Bedrooms",
    subtitle: "King-size comfort, warm wooden interiors and peaceful forest mornings.",
    href: "/accommodation",
    objectPosition: "62% center",
    image: {
      src: "/assets/images/resort/vanalya-villa-bedroom-interior.webp",
      alt: "Warm villa bedroom interior with king-size bed, timber ceiling, cane seating, and forest-facing window at Vanalya Farm Stay",
      caption: "Restful villa bedroom",
      isTemporary: false,
    },
  },
  {
    id: "stay-bathroom",
    title: "Elegant Bath Space",
    ctaLabel: "Explore Bath Space",
    subtitle: "A thoughtfully designed space to refresh and unwind.",
    href: "/accommodation",
    objectPosition: "55% center",
    image: {
      src: "/assets/images/resort/vanalya-suite-bathroom-interior.webp",
      alt: "Elegant bath space with warm tiles, wooden vanity, vessel sink, mirror, and rain shower at Vanalya Farm Stay",
      caption: "Elegant bath space",
      isTemporary: false,
    },
  },
  {
    id: "stay-riverstone",
    title: "Riverstone Pavilions",
    subtitle: "Earthy textures and a quiet setting for time together.",
    href: "/accommodation",
    image: accommodations[1].image,
  },
  {
    id: "stay-verandah",
    title: "Together Under the Canopy",
    subtitle: "Share warm conversations and unhurried moments with your loved ones beneath the shaded pavilion.",
    href: "/gallery",
    objectPosition: "50% 25%",
    image: {
      src: "/assets/images/family/vanalya-family-verandah-portrait.webp",
      alt: "Family smiling warmly together beneath the shaded thatched pavilion at Vanalya Farm Stay",
      caption: "Together under the canopy",
      isTemporary: false,
    },
  },
  {
    id: "stay-courtyard",
    title: "Hillside Moments",
    subtitle: "Fresh mountain air, shared laughter and beautiful moments together surrounded by greenery.",
    href: "/gallery",
    objectPosition: "50% 35%",
    image: {
      src: "/assets/images/family/vanalya-family-hillside-laughter.webp",
      alt: "Guests laughing together on the grassy hillside surrounded by forest greenery at Vanalya Farm Stay",
      caption: "Hillside moments together",
      isTemporary: false,
    },
  },
  {
    id: "stay-plunge",
    title: "Twilight Plunge Pavilion",
    subtitle: "A refreshing dip with the forest as your backdrop.",
    href: "/experiences",
    image: {
      src: "/assets/images/resort/vanalya-pool-pavilion-ridge.webp",
      alt: "Plunge pool and thatched pavilion overlooking the misty green forest ridge at Vanalya Farm Stay",
      caption: "Plunge pavilion overlooking the hills",
      isTemporary: false,
    },
  },
];

export const wildernessMarkers: WildernessMarker[] = [
  {
    id: "marker-vanalya",
    title: "Vanalya Farm Stay",
    subtitle: "Private Forest Sanctuary",
    description:
      "Set quietly along the forested edge bordering Rajaji National Park in Uttarakhand, designed for stillness and privacy.",
    xPercent: 48,
    yPercent: 46,
    image: mediaAssets.hero,
    href: "/about",
  },
  {
    id: "marker-rajaji",
    title: "Rajaji National Park",
    subtitle: "Shiwalik Wildlife Corridor",
    description:
      "Home to sal forests, seasonal riverbeds, Asian elephants, and rich foothill biodiversity along the Himalayan edge.",
    xPercent: 25,
    yPercent: 34,
    image: {
      src: "/assets/images/resort/vanalya-shiwalik-golden-hour.webp",
      alt: "Golden hour mist drifting over the forested Shiwalik hills and river valley near Rajaji National Park",
      caption: "Rajaji & Shiwalik ridge at golden hour",
      isTemporary: false,
    },
    href: "/location",
  },
  {
    id: "marker-trails",
    title: "Sal Forest Trails",
    subtitle: "Guided Morning Walks",
    description:
      "Quiet woodland paths where naturalists introduce native flora, haldu canopies, and seasonal foothill ecology.",
    xPercent: 68,
    yPercent: 30,
    image: mediaAssets.intro,
    href: "/experiences",
  },
  {
    id: "marker-birding",
    title: "Hornbill Canopy Edge",
    subtitle: "Dawn Birdwatching",
    description:
      "Mature fruiting fig and sal edges frequented by Great Indian Hornbills, kingfishers, and migratory forest birds.",
    xPercent: 74,
    yPercent: 64,
    image: {
      src: atlasIllustrations.hornbill,
      alt: "Natural-history illustration of a Great Indian Hornbill",
      caption: "Avian sanctuary",
      isTemporary: true,
    },
    href: "/experiences",
  },
  {
    id: "marker-dining",
    title: "Lantern Clearing",
    subtitle: "Evening Forest Dining",
    description:
      "Intimate open-air tables lit by brass lanterns beneath the trees, celebrating seasonal Uttarakhand harvests.",
    xPercent: 34,
    yPercent: 70,
    image: {
      src: "/assets/images/resort/vanalya-forest-dining-spread.webp",
      alt: "Freshly prepared regional dishes, rotis, chutneys, and salad served on a warm timber table at Vanalya Farm Stay",
      caption: "Seasonal dining at Vanalya",
      isTemporary: false,
    },
    href: "/experiences",
  },
];

export const experienceRows: ExperienceRowItem[] = [
  {
    id: "exp-row-1",
    number: "01",
    title: "Wake Up in the Wilderness",
    description:
      "Begin each morning to mist drifting through the sal canopy, warm herbal infusions on your veranda, and undisturbed quiet.",
    image: mediaAssets.hero,
  },
  {
    id: "exp-row-2",
    number: "02",
    title: "Stay Surrounded by Nature",
    description:
      "Teak joinery, hand-dressed stone, and wide glass thresholds allow every residence to breathe with the surrounding forest.",
    image: accommodations[0].image,
  },
  {
    id: "exp-row-3",
    number: "03",
    title: "Relax and Reconnect",
    description:
      "Unhurried afternoons with a book in the stone courtyard, deep riverstone soaking baths, and unhurried conversation.",
    image: accommodations[1].image,
  },
  {
    id: "exp-row-4",
    number: "04",
    title: "Discover the Forest",
    description:
      "Early-morning naturalist walks and birdwatching along the quiet edges bordering Rajaji National Park.",
    image: {
      src: "/assets/images/resort/vanalya-forest-woodland-stream.webp",
      alt: "Lush green woodland and shallow forest stream in the foothills at Vanalya Farm Stay",
      caption: "Woodland stream & trail",
      isTemporary: false,
    },
  },
  {
    id: "exp-row-5",
    number: "05",
    title: "Unwind by the Pool",
    description:
      "As twilight settles over the Shiwalik foothills, cool plunge waters mirror the evening sky beside lantern-lit decks.",
    image: {
      src: "/assets/images/resort/vanalya-pool-pavilion-ridge.webp",
      alt: "Outdoor plunge pool and thatched pavilion overlooking the misty green hills at Vanalya Farm Stay",
      caption: "Poolside overlooking the ridge",
      isTemporary: false,
    },
  },
];

export const stepInsideSpaces: StepInsideSpace[] = [
  {
    id: "space-bedroom",
    label: "Bedroom",
    caption: "Warm timber ceilings, a king-size bed, and natural forest light.",
    image: {
      src: "/assets/images/resort/vanalya-villa-bedroom-interior.webp",
      alt: "Warm villa bedroom interior with king-size bed, timber ceiling, cane seating, and forest-facing window",
      caption: "Villa bedroom interior",
      isTemporary: false,
    },
  },
  {
    id: "space-verandah",
    label: "Wooden Verandah",
    caption: "Hand-laid stone paths meeting shaded timber verandas.",
    image: {
      src: "/assets/images/resort/vanalya-wooden-veranda-chairs.webp",
      alt: "Sunlit timber veranda with woven rattan chairs facing the surrounding forest",
      caption: "Wooden veranda seating",
      isTemporary: false,
    },
  },
  {
    id: "space-bathroom",
    label: "Bathroom",
    caption: "Warm tiled interiors with a wooden vanity, mirror, and rain shower.",
    image: {
      src: "/assets/images/resort/vanalya-suite-bathroom-interior.webp",
      alt: "Tiled villa bathroom interior with wooden vanity, vessel sink, mirror, and rain shower",
      caption: "Suite bathroom interior",
      isTemporary: false,
    },
  },
  {
    id: "space-pool",
    label: "Swimming Pool",
    caption: "Minimalist twilight plunge overlooking the forested valley.",
    image: {
      src: "/assets/images/resort/vanalya-pool-pavilion-ridge.webp",
      alt: "Outdoor plunge pool and thatched pavilion overlooking the misty green hills at Vanalya Farm Stay",
      caption: "Poolside pavilion",
      isTemporary: false,
    },
  },
  {
    id: "space-exterior",
    label: "Resort Exterior",
    caption: "Quiet courtyard architecture softened by earthen planters.",
    image: {
      src: "/assets/images/resort/vanalya-thatched-pavilion-seating.webp",
      alt: "Open-air thatched dining pavilion with woven rattan chairs and timber table beside the pool",
      caption: "Thatched pavilion exterior",
      isTemporary: false,
    },
  },
  {
    id: "space-surroundings",
    label: "Natural Surroundings",
    caption: "Misty sal trails and undisturbed foothills of Uttarakhand.",
    image: {
      src: "/assets/images/resort/vanalya-forest-woodland-stream.webp",
      alt: "Lush green woodland and shallow forest stream in the foothills at Vanalya Farm Stay",
      caption: "Woodland stream surroundings",
      isTemporary: false,
    },
  },
];

export const faqItems: FaqItem[] = [
  {
    id: "faq-book",
    question: "How do I request a stay at Vanalya?",
    answer:
      "You can submit your preferred check-in and check-out dates, guest count, and any special requests through our Reservations page. Our hospitality desk responds personally with availability and tailored stay details.",
  },
  {
    id: "faq-location",
    question: "Where is Vanalya Farm Stay located?",
    answer:
      "Vanalya is a private forest retreat bordering Rajaji National Park in Uttarakhand, India. Exact gate directions and arrival coordinates are shared upon confirmed reservation to preserve guest privacy.",
  },
  {
    id: "faq-transfers",
    question: "Which airport and railway stations are closest?",
    answer:
      "The retreat is accessible via Jolly Grant Airport in Dehradun as well as Haridwar and Rishikesh railway stations. Private transfers can be arranged on request when submitting your enquiry.",
  },
  {
    id: "faq-experiences",
    question: "What forest experiences are available during a stay?",
    answer:
      "Depending on seasonal conditions, guests can arrange guided morning nature walks, birdwatching sessions along the canopy edge, lantern-lit forest dining, or quiet time by the courtyard and plunge pool.",
  },
  {
    id: "faq-enquiries",
    question: "Does submitting an enquiry confirm my booking immediately?",
    answer:
      "No. Because Vanalya hosts a limited number of private residences, every enquiry is reviewed personally by our reservations desk. A stay is confirmed only after written confirmation from our team.",
  },
];

export const momentsRowOne: MomentCard[] = [
  {
    id: "mom-1",
    title: "First Light in the Clearing",
    note: "Morning mist drifting through the sal trees before breakfast on the deck.",
    tag: "Dawn",
    image: mediaAssets.hero,
  },
  {
    id: "mom-2",
    title: "Teak & Raw Linen",
    note: "Quiet interiors shaped by natural timber and unhurried morning light.",
    tag: "Residences",
    image: accommodations[0].image,
  },
  {
    id: "mom-3",
    title: "Lanterns Under the Canopy",
    note: "Seasonal Uttarakhand fare served privately beneath mature woodland.",
    tag: "Dining",
    image: {
      src: "/assets/images/resort/vanalya-forest-dining-spread.webp",
      alt: "Freshly prepared regional dishes, rotis, chutneys, and salad served on a warm timber table at Vanalya Farm Stay",
      caption: "Forest dining",
      isTemporary: false,
    },
  },
  {
    id: "mom-4",
    title: "Footpaths in the Ferns",
    note: "Shaded stone walkways connecting each pavilion to the forest edge.",
    tag: "Architecture",
    image: mediaAssets.intro,
  },
];

export const momentsRowTwo: MomentCard[] = [
  {
    id: "mom-5",
    title: "Riverstone Stillness",
    note: "Cool stone textures and deep soaking baths overlooking quiet foliage.",
    tag: "Sanctuary",
    image: accommodations[1].image,
  },
  {
    id: "mom-6",
    title: "Twilight Over the Ridge",
    note: "Still plunge waters reflecting the amber dusk across the valley.",
    tag: "Evening",
    image: mediaAssets.cinematic,
  },
  {
    id: "mom-7",
    title: "Afternoon Courtyard Light",
    note: "Weathered teak columns and earthen planters in warm hillside shade.",
    tag: "Stillness",
    image: {
      src: "/assets/images/resort/vanalya-thatched-pavilion-seating.webp",
      alt: "Open-air thatched dining pavilion with woven rattan chairs and timber table beside the pool",
      caption: "Shaded thatched pavilion seating",
      isTemporary: false,
    },
  },
  {
    id: "mom-8",
    title: "Foothill Trails",
    note: "Unhurried morning walks along the quiet edges of Rajaji National Park.",
    tag: "Wilderness",
    image: {
      src: "/assets/images/resort/vanalya-forest-stone-path.webp",
      alt: "Shaded stone pathway winding through tall forest trees at Vanalya Farm Stay",
      caption: "Forest pathway",
      isTemporary: false,
    },
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "forest-drives",
    title: "Forest Drives",
    category: "Rajaji Corridor",
    summary:
      "Early-morning safaris into the Shiwalik foothills and seasonal riverbeds of Rajaji.",
    description:
      "Explore the diverse habitats of Rajaji National Park—from tall sal corridors to open chaur grasslands—accompanied by seasoned local naturalists.",
    timing: "Dawn & Late Afternoon",
    illustration: atlasIllustrations.shiwalikAtlas,
    illustrationAlt: "Engraved illustration of the Shiwalik mountain ridges and forest valley",
    image: {
      src: "/assets/images/resort/vanalya-shiwalik-golden-hour.webp",
      alt: "Golden hour mist drifting over the forested Shiwalik hills and river valley near Rajaji National Park",
      caption: "Morning light in the Rajaji corridor",
      isTemporary: false,
    },
  },
  {
    id: "birdwatching",
    title: "Birdwatching",
    category: "Avian Ecology",
    summary:
      "Quiet dawn sessions observing hornbills, kingfishers, and migratory woodland species.",
    description:
      "Set out at first light with binoculars and field guides along quiet canopy edges where pied and great hornbills frequent fruiting fig trees.",
    timing: "06:00 – 08:30 IST",
    illustration: atlasIllustrations.hornbill,
    illustrationAlt: "Natural-history illustration of a Great Indian Hornbill perched on a branch",
    image: {
      src: "/assets/images/resort/vanalya-river-valley-clouds.webp",
      alt: "Misty forested river valley and Shiwalik ridges bordering Rajaji National Park",
      caption: "Misty valley corridor at dawn",
      isTemporary: false,
    },
  },
  {
    id: "nature-walks",
    title: "Nature Walks",
    category: "Botanical Trails",
    summary:
      "Unhurried guided walks learning the flora, medicinal herbs, and ecology of the foothills.",
    description:
      "Follow shaded trails with our resident botanist to discover sal, haldu, and native ferns while listening to the shifting stillness of the forest.",
    timing: "Morning or Late Afternoon",
    illustration: atlasIllustrations.salBranch,
    illustrationAlt: "Botanical ink illustration of an Indian Sal tree branch",
    image: {
      src: "/assets/images/resort/vanalya-forest-woodland-stream.webp",
      alt: "Lush green woodland and shallow forest stream in the foothills at Vanalya Farm Stay",
      caption: "Woodland stream & botanical trail",
      isTemporary: false,
    },
  },
  {
    id: "forest-dining",
    title: "Forest Dining",
    category: "Seasonal Table",
    summary:
      "Regional Garhwali and contemporary menus served by brass lantern light beneath the trees.",
    description:
      "Ingredient-led meals shaped by Uttarakhand harvests, served privately on your veranda or in a quiet stone clearing lit by candlelight.",
    timing: "Evenings by Arrangement",
    illustration: atlasIllustrations.brassLantern,
    illustrationAlt: "Ink and watercolor illustration of a brass forest lantern with ferns",
    image: {
      src: "/assets/images/resort/vanalya-forest-dining-spread.webp",
      alt: "Freshly prepared regional dishes, rotis, chutneys, and salad served on a warm timber table at Vanalya Farm Stay",
      caption: "Evening table in the clearing",
      isTemporary: false,
    },
  },
  {
    id: "relaxation",
    title: "Rest & Stillness",
    category: "Sanctuary Pace",
    summary:
      "Shaded stone courtyards, twilight plunges, and quiet afternoons with no schedule at all.",
    description:
      "Designed for guests who wish to do very little—linger beside the stone courtyard, read under the teak pergola, or watch dusk settle over the ridge.",
    timing: "All Day",
    illustration: atlasIllustrations.spottedDeer,
    illustrationAlt: "Natural-history illustration of a Chital spotted deer in forest grass",
    image: {
      src: "/assets/images/resort/vanalya-pool-pavilion-ridge.webp",
      alt: "Outdoor plunge pool and thatched pavilion overlooking the misty green hills at Vanalya Farm Stay",
      caption: "Poolside stillness",
      isTemporary: false,
    },
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Sanctuary at First Light",
    category: "Architecture",
    aspect: "wide",
    image: mediaAssets.hero,
  },
  {
    id: "gal-2",
    title: "Forest Canopy Clearing",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-forest-canopy-overhead.webp",
      alt: "Overhead aerial view of Vanalya Farm Stay clearing surrounded by dense green sal forest canopy",
      caption: "Forest canopy from above",
      isTemporary: false,
    },
  },
  {
    id: "gal-3",
    title: "Twilight Ridge Pavilion",
    category: "Evenings",
    aspect: "wide",
    image: mediaAssets.cinematic,
  },
  {
    id: "gal-4",
    title: "Thatched Pavilion Seating",
    category: "Architecture",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-thatched-pavilion-seating.webp",
      alt: "Open-air thatched dining pavilion with woven rattan chairs and timber table beside the pool",
      caption: "Shaded thatched pavilion seating",
      isTemporary: false,
    },
  },
  {
    id: "gal-5",
    title: "Stone Terraced Pathways",
    category: "Architecture",
    aspect: "landscape",
    image: mediaAssets.intro,
  },
  {
    id: "gal-6",
    title: "Poolside & Misty Ridge",
    category: "Architecture",
    aspect: "landscape",
    image: experiences[4].image,
  },
  {
    id: "gal-7",
    title: "Shiwalik Golden Hour",
    category: "Forest",
    aspect: "landscape",
    image: experiences[0].image,
  },
  {
    id: "gal-8",
    title: "Garden Rattan Veranda",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-rattan-veranda-seating.webp",
      alt: "Woven rattan chairs and timber dining table surrounded by lush resort greenery",
      caption: "Garden seating amidst greenery",
      isTemporary: false,
    },
  },
  {
    id: "gal-9",
    title: "Dusk Over the Clearing",
    category: "Evenings",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-resort-dusk-clearing-aerial.webp",
      alt: "Dusk aerial view of Vanalya Farm Stay buildings illuminated in the forested clearing",
      caption: "Resort clearing at dusk",
      isTemporary: false,
    },
  },
  {
    id: "gal-10",
    title: "Terraced Estate from Above",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-terraced-estate-aerial.webp",
      alt: "Top-down aerial view of Vanalya Farm Stay terraced hillside surrounded by woodland",
      caption: "Terraced estate clearing",
      isTemporary: false,
    },
  },
  {
    id: "gal-11",
    title: "River Valley & Low Clouds",
    category: "Forest",
    aspect: "landscape",
    image: experiences[1].image,
  },
  {
    id: "gal-12",
    title: "Pool & Thatch from Above",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-pool-overhead-thatch.webp",
      alt: "Overhead drone view of the blue-tiled plunge pool and thatched pavilion roof",
      caption: "Overhead pool and thatch",
      isTemporary: false,
    },
  },
  {
    id: "gal-13",
    title: "Shiwalik Hills in Daylight",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-shiwalik-hills-daylight.webp",
      alt: "Sweeping daytime view of the forested Shiwalik hills and river valley",
      caption: "Forested foothills in daylight",
      isTemporary: false,
    },
  },
  {
    id: "gal-14",
    title: "Sunset Clouds Over the Ridge",
    category: "Evenings",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-ridge-sunset-clouds.webp",
      alt: "Warm sunset clouds glowing above the dark forested mountain ridges",
      caption: "Evening clouds over the ridge",
      isTemporary: false,
    },
  },
  {
    id: "gal-15",
    title: "Poolside Pavilion Portrait",
    category: "Architecture",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-poolside-pavilion-portrait.webp",
      alt: "Guest standing beside the outdoor pool and thatched pavilion overlooking the hills",
      caption: "Poolside beside the thatched pavilion",
      isTemporary: false,
    },
  },
  {
    id: "gal-16",
    title: "Pool Overlooking Misty Hills",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-pool-misty-hills-view.webp",
      alt: "Wide view of the outdoor pool edge overlooking misty green hills",
      caption: "Pool edge facing the hills",
      isTemporary: false,
    },
  },
  {
    id: "gal-17",
    title: "Pool Steps & Thatch",
    category: "Architecture",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-pool-steps-pavilion.webp",
      alt: "Steps leading into the plunge pool under the shaded thatched pavilion",
      caption: "Pool steps under the thatch",
      isTemporary: false,
    },
  },
  {
    id: "gal-18",
    title: "Morning Stillness by the Pool",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-pool-morning-robe.webp",
      alt: "Guest in white robe pausing on the pool steps in morning light",
      caption: "Morning light at the pool",
      isTemporary: false,
    },
  },
  {
    id: "gal-19",
    title: "Pool & Mountain Panorama",
    category: "Forest",
    aspect: "wide",
    image: {
      src: "/assets/images/resort/vanalya-pool-ridge-panorama.webp",
      alt: "Full-width view of the resort pool with forested mountain ridges behind",
      caption: "Pool with mountain backdrop",
      isTemporary: false,
    },
  },
  {
    id: "gal-20",
    title: "Poolside Pavilion",
    category: "Evenings",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-poolside-pavilion-portrait.webp",
      alt: "Guest standing beside the outdoor plunge pool overlooking misty green hills at Vanalya Farm Stay",
      caption: "Misty mornings beside the pool",
      isTemporary: false,
    },
  },
  {
    id: "gal-21",
    title: "Open-Air Kitchen Hearth",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-open-kitchen-cooking.webp",
      alt: "Open-air resort kitchen stove and cookware illuminated by forest daylight",
      caption: "Open-air kitchen",
      isTemporary: false,
    },
  },
  {
    id: "gal-22",
    title: "Chef at the Wok",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-chef-wok-kitchen.webp",
      alt: "Chef preparing fresh dishes at the wok in Vanalya's open kitchen",
      caption: "Freshly cooked to order",
      isTemporary: false,
    },
  },
  {
    id: "gal-23",
    title: "Morning Kitchen Prep",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-kitchen-whisking-prep.webp",
      alt: "Chef whisking batter in a steel bowl in the resort kitchen",
      caption: "Morning batter preparation",
      isTemporary: false,
    },
  },
  {
    id: "gal-24",
    title: "Fresh Garden Herbs",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-kitchen-herb-prep.webp",
      alt: "Close-up of fresh green herbs being finely chopped on a kitchen board",
      caption: "Freshly chopped herbs",
      isTemporary: false,
    },
  },
  {
    id: "gal-25",
    title: "Inside the Open Kitchen",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-chef-open-kitchen.webp",
      alt: "Wide view of the chef working at the stainless counter in the sunlit open kitchen",
      caption: "Daylight in the open kitchen",
      isTemporary: false,
    },
  },
  {
    id: "gal-26",
    title: "Seasonal Vegetable Prep",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-chef-vegetable-prep.webp",
      alt: "Chef slicing fresh vegetables in the open-air kitchen",
      caption: "Seasonal produce prep",
      isTemporary: false,
    },
  },
  {
    id: "gal-27",
    title: "Hand-Prepped Ingredients",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-kitchen-ingredient-prep.webp",
      alt: "Close-up of hands preparing fresh red onions in the kitchen",
      caption: "Ingredient preparation",
      isTemporary: false,
    },
  },
  {
    id: "gal-28",
    title: "Forest Dining Spread",
    category: "Evenings",
    aspect: "landscape",
    image: experiences[3].image,
  },
  {
    id: "gal-29",
    title: "Garden Salad & Chutneys",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-salad-chutneys.webp",
      alt: "Overhead view of crisp garden salad, mint chutney, and warm roti on a timber table",
      caption: "Salad and house chutneys",
      isTemporary: false,
    },
  },
  {
    id: "gal-30",
    title: "Shared Timber Table",
    category: "Evenings",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-thali-overhead.webp",
      alt: "Overhead spread of regional curries, salad, rotis, and raita shared at the timber table",
      caption: "Regional meal spread",
      isTemporary: false,
    },
  },
  {
    id: "gal-31",
    title: "Mint Chutney & Fresh Greens",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-dining-chutney-salad-closeup.webp",
      alt: "Close-up of vibrant green mint chutney, curry, and fresh beetroot-tomato salad",
      caption: "House-ground chutney",
      isTemporary: false,
    },
  },
  {
    id: "gal-32",
    title: "Regional Curries & Bread",
    category: "Evenings",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-dining-curries-portrait.webp",
      alt: "Portrait view of warm curries, raita, and folded rotis on the wooden dining table",
      caption: "Warm curries and rotis",
      isTemporary: false,
    },
  },
  {
    id: "gal-33",
    title: "Crisp Seasonal Salad",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-dining-fresh-salad.webp",
      alt: "Close-up of fresh beetroot, tomato, cucumber, and green chili salad",
      caption: "Fresh seasonal salad",
      isTemporary: false,
    },
  },
  {
    id: "gal-34",
    title: "Spiced Homestyle Sabzi",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-dining-spiced-sabzi.webp",
      alt: "Bowl of slow-cooked spiced vegetable sabzi garnished with fresh coriander",
      caption: "Homestyle spiced sabzi",
      isTemporary: false,
    },
  },
  {
    id: "gal-35",
    title: "Steamed Basmati Rice",
    category: "Interiors",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-dining-basmati-rice.webp",
      alt: "Bowl of fluffy steamed basmati rice served beside fresh salad",
      caption: "Steamed basmati rice",
      isTemporary: false,
    },
  },
  {
    id: "gal-36",
    title: "Spiced Dish & Raita",
    category: "Evenings",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-spiced-dish-raita.webp",
      alt: "Dry spiced dish served in stoneware beside tempered raita and rice",
      caption: "Stoneware table service",
      isTemporary: false,
    },
  },
  {
    id: "gal-37",
    title: "Curries on Timber",
    category: "Evenings",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-curries-landscape.webp",
      alt: "Landscape close-up of rich regional curries and folded rotis on a timber table",
      caption: "Evening curry service",
      isTemporary: false,
    },
  },
  {
    id: "gal-38",
    title: "Warm Folded Rotis",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-folded-rotis.webp",
      alt: "Freshly griddled folded rotis served warm on a ceramic plate",
      caption: "Freshly griddled rotis",
      isTemporary: false,
    },
  },
  {
    id: "gal-39",
    title: "Tempered Raita",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-raita-bowl.webp",
      alt: "Chilled yogurt raita topped with roasted cumin and fresh herbs",
      caption: "Cumin-tempered raita",
      isTemporary: false,
    },
  },
  {
    id: "gal-40",
    title: "Woven Roti Basket",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-roti-basket.webp",
      alt: "Woven cane basket lined with linen holding warm whole-wheat rotis",
      caption: "Warm rotis in cane basket",
      isTemporary: false,
    },
  },
  {
    id: "gal-41",
    title: "Curry & Basmati Bowl",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-curry-rice-bowl.webp",
      alt: "Warm spiced vegetable curry served beside steamed basmati rice and salad",
      caption: "Homestyle curry and rice",
      isTemporary: false,
    },
  },
  {
    id: "gal-42",
    title: "Table Spread & Chutneys",
    category: "Evenings",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-dining-spread-angle.webp",
      alt: "Angled view of regional curries, mint chutney, salad, and rotis on timber",
      caption: "Regional dining table",
      isTemporary: false,
    },
  },
  {
    id: "gal-43",
    title: "Plated Forest Thali",
    category: "Evenings",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-dining-thali-served.webp",
      alt: "Overhead view of a served thali plate surrounded by curries, raita, and salad",
      caption: "Served meal spread",
      isTemporary: false,
    },
  },
  {
    id: "gal-44",
    title: "Quiet Veranda Reading",
    category: "Architecture",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-veranda-reading-portrait.webp",
      alt: "Guest reading on the shaded timber veranda in woven rattan seating",
      caption: "Morning reading on the veranda",
      isTemporary: false,
    },
  },
  {
    id: "gal-45",
    title: "Morning on the Veranda",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-veranda-morning-robe.webp",
      alt: "Guest standing on the timber-columned veranda overlooking garden greenery",
      caption: "Timber-columned veranda",
      isTemporary: false,
    },
  },
  {
    id: "gal-46",
    title: "Veranda Tea & Forest Air",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-veranda-tea-view.webp",
      alt: "Guest enjoying morning tea beneath the timber porch roof facing trees",
      caption: "Morning tea on the porch",
      isTemporary: false,
    },
  },
  {
    id: "gal-47",
    title: "Morning Lawn Yoga",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-lawn-yoga-morning.webp",
      alt: "Morning yoga session on the resort lawn backed by stone walls and forest hills",
      caption: "Yoga on the terraced lawn",
      isTemporary: false,
    },
  },
  {
    id: "gal-48",
    title: "Lawn Badminton",
    category: "Forest",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-lawn-badminton.webp",
      alt: "Guest playing badminton on the shaded garden lawn beneath tall trees",
      caption: "Outdoor games on the lawn",
      isTemporary: false,
    },
  },
  {
    id: "gal-49",
    title: "Veranda Arrival",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-cottage-veranda-arrival.webp",
      alt: "Guest arriving along the shaded timber veranda of a forest cottage",
      caption: "Arrival at the cottage veranda",
      isTemporary: false,
    },
  },
  {
    id: "gal-50",
    title: "Cottage Porch Steps",
    category: "Architecture",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-cottage-steps-arrival.webp",
      alt: "Guest stepping onto the sunlit cottage porch framed by greenery",
      caption: "Stepping onto the cottage porch",
      isTemporary: false,
    },
  },
  {
    id: "gal-51",
    title: "Woodland Boulder Clearing",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-forest-rock-clearing.webp",
      alt: "Natural woodland clearing with mossy boulders and overhanging forest branches",
      caption: "Mossy boulder clearing",
      isTemporary: false,
    },
  },
  {
    id: "gal-52",
    title: "Forest Mist & Foliage",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-forest-mist-portrait.webp",
      alt: "Guest holding a fresh forest sprig amid soft woodland mist",
      caption: "Woodland stillness",
      isTemporary: false,
    },
  },
  {
    id: "gal-53",
    title: "Mossy Stone Sanctuary",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-mossy-rock-forest.webp",
      alt: "Quiet moment beside mossy forest boulders and shaded greenery",
      caption: "Among mossy forest stones",
      isTemporary: false,
    },
  },
  {
    id: "gal-54",
    title: "Botanical Detail",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-forest-leaf-detail.webp",
      alt: "Close-up of fresh green forest leaves held against natural woodland light",
      caption: "Fresh woodland foliage",
      isTemporary: false,
    },
  },
  {
    id: "gal-55",
    title: "Beside the Forest Stream",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-forest-stream-stillness.webp",
      alt: "Guest seated quietly along a clear shallow stream beneath dense forest canopy",
      caption: "Shallow forest stream",
      isTemporary: false,
    },
  },
  {
    id: "gal-56",
    title: "Courtyard Duck Pond",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-duck-pond-courtyard.webp",
      alt: "Stone-edged duck pond set into the green lawn beside the cottages",
      caption: "Stone duck pond on the lawn",
      isTemporary: false,
    },
  },
  {
    id: "gal-57",
    title: "Ducks & Mountain Backdrop",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-duck-pond-hills.webp",
      alt: "Ducks swimming in the resort pond with misty forested hills behind",
      caption: "Pond with misty hills",
      isTemporary: false,
    },
  },
  {
    id: "gal-58",
    title: "Garden Picnic Basket",
    category: "Evenings",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-picnic-basket-fruit.webp",
      alt: "Woven picnic basket filled with fresh seasonal fruit on the lawn",
      caption: "Fresh fruit picnic basket",
      isTemporary: false,
    },
  },
  {
    id: "gal-59",
    title: "Lawn Picnic by the Pond",
    category: "Evenings",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-lawn-picnic-ducks.webp",
      alt: "Guest seated on a picnic blanket on the lawn beside the duck pond",
      caption: "Afternoon picnic on the lawn",
      isTemporary: false,
    },
  },
  {
    id: "gal-60",
    title: "Pond & Hilltop Lawn",
    category: "Forest",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-pond-lawn-panorama.webp",
      alt: "Portrait view of the resort lawn, duck pond, and misty Shiwalik ridges",
      caption: "Lawn and ridge panorama",
      isTemporary: false,
    },
  },
  {
    id: "gal-61",
    title: "Morning by the Pond",
    category: "Forest",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-pond-edge-morning.webp",
      alt: "Guest seated along the stone pond wall enjoying fresh juice in morning light",
      caption: "Morning refreshment by the pond",
      isTemporary: false,
    },
  },
  {
    id: "gal-62",
    title: "Forest Cottage Exterior",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-cottage-exterior-front.webp",
      alt: "Front view of a Vanalya Farm Stay cottage with timber veranda columns and garden lawn",
      caption: "Cottage front elevation",
      isTemporary: false,
    },
  },
  {
    id: "gal-63",
    title: "Timber Porch Wing",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-cottage-exterior-side.webp",
      alt: "Side perspective of the cottage row with continuous wooden veranda and trees",
      caption: "Cottage veranda row",
      isTemporary: false,
    },
  },
  {
    id: "gal-64",
    title: "Wooden Veranda Seating",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-wooden-veranda-chairs.webp",
      alt: "Sunlit timber veranda with woven rattan chairs facing the surrounding forest",
      caption: "Shaded timber veranda",
      isTemporary: false,
    },
  },
  {
    id: "gal-65",
    title: "Suite Bath & Vanity",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-suite-bathroom-interior.webp",
      alt: "Clean tiled suite bathroom with wooden vanity, mirror, and walk-in shower",
      caption: "Suite bathroom interior",
      isTemporary: false,
    },
  },
  {
    id: "gal-66",
    title: "In-Room Bathrobes",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-suite-robes-rack.webp",
      alt: "Two white cotton bathrobes hanging on a wooden rack inside the suite",
      caption: "Suite wardrobe and robes",
      isTemporary: false,
    },
  },
  {
    id: "gal-67",
    title: "Vanalya Embroidered Robe",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-branded-robe-detail.webp",
      alt: "Close-up of a crisp white Vanalya Farm Stay bathrobe on a wooden hanger",
      caption: "Vanalya Farm Stay bathrobe",
      isTemporary: false,
    },
  },
  {
    id: "gal-68",
    title: "Sunlit Cottage Veranda",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-cottage-veranda-sunlight.webp",
      alt: "Morning sunlight filtering across the cottage veranda and garden",
      caption: "Morning light on the veranda",
      isTemporary: false,
    },
  },
  {
    id: "gal-69",
    title: "Cottage Front Steps",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-cottage-porch-guest.webp",
      alt: "Front steps and timber porch of a Vanalya cottage framed by forest trees",
      caption: "Cottage porch entrance",
      isTemporary: false,
    },
  },
  {
    id: "gal-70",
    title: "Poolside Thatched View",
    category: "Evenings",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-pool-overhead-thatch.webp",
      alt: "Overhead view of the tiled outdoor plunge pool beside the thatched pavilion at Vanalya Farm Stay",
      caption: "Plunge pool beside the thatched roof",
      isTemporary: false,
    },
  },
  {
    id: "gal-71",
    title: "Stone-Edged Plunge Pool",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-plunge-pool-empty.webp",
      alt: "Clear stone-edged plunge pool surrounded by forest trees and thatched roof",
      caption: "Outdoor plunge pool",
      isTemporary: false,
    },
  },
  {
    id: "gal-72",
    title: "Shaded Forest Pathway",
    category: "Forest",
    aspect: "portrait",
    image: {
      src: "/assets/images/resort/vanalya-forest-stone-path.webp",
      alt: "Shaded stone pathway winding through tall forest trees at Vanalya Farm Stay",
      caption: "Forest stone pathway",
      isTemporary: false,
    },
  },
  {
    id: "gal-73",
    title: "Cottage Garden Lawn",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-cottage-garden-lawn.webp",
      alt: "Grassy garden lawn bordered by stone edging in front of the cottages",
      caption: "Cottage garden lawn",
      isTemporary: false,
    },
  },
  {
    id: "gal-74",
    title: "Woodland Slope & Trees",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-woodland-slope-trees.webp",
      alt: "Dappled sunlight across the quiet woodland slope surrounding Vanalya Farm Stay",
      caption: "Dappled woodland slope",
      isTemporary: false,
    },
  },
  {
    id: "gal-75",
    title: "Woodland Stream Trail",
    category: "Forest",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-forest-woodland-stream.webp",
      alt: "Lush green woodland and shallow forest stream in the foothills at Vanalya Farm Stay",
      caption: "Woodland stream trail",
      isTemporary: false,
    },
  },
  {
    id: "gal-76",
    title: "Cottage Walkway & Trees",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-cottage-walkway-trees.webp",
      alt: "Garden walkway passing the timber-framed cottages beneath mature trees",
      caption: "Walkway beside the cottages",
      isTemporary: false,
    },
  },
  {
    id: "gal-77",
    title: "Garden Path to Poolside",
    category: "Architecture",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-cottage-garden-path.webp",
      alt: "Stone garden path leading past the cottage veranda toward the thatched pavilion",
      caption: "Path toward the pavilion",
      isTemporary: false,
    },
  },
  {
    id: "gal-78",
    title: "In-Room Tea & Coffee Tray",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-suite-tea-kettle.webp",
      alt: "Electric kettle, ceramic cups, and tea assortment on a suite tray",
      caption: "Suite tea and coffee service",
      isTemporary: false,
    },
  },
  {
    id: "gal-79",
    title: "Suite Pantry & Counter",
    category: "Interiors",
    aspect: "landscape",
    image: {
      src: "/assets/images/resort/vanalya-suite-pantry-interior.webp",
      alt: "Bright suite pantry counter with timber cabinetry, sink, and window light",
      caption: "Suite pantry interior",
      isTemporary: false,
    },
  },
];

export const locationDetails = {
  region: "Rajaji National Park, Uttarakhand, India",
  settingDescription:
    "Set along the forested foothills of the Shiwalik range bordering Rajaji National Park, Vanalya sits within a tranquil corridor of sal, teak, and seasonal riverbeds.",
  accessNotes: [
    {
      label: "By Air",
      detail: "Connected via Jolly Grant Airport, Dehradun.",
    },
    {
      label: "By Rail",
      detail: "Accessible from Haridwar and Rishikesh railway stations.",
    },
    {
      label: "By Road",
      detail: "Reached via the Dehradun–Haridwar forest corridor; private transfers arranged on request.",
    },
  ],
  coordinatesNote:
    "Exact arrival directions are shared directly by Vanalya Farm Stay management via WhatsApp or telephone prior to your arrival.",
};
