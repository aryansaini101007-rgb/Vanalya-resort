/**
 * Central content & asset configuration for Vanalya Resort.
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
  image: MediaAsset;
}

export interface StayCardItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  image: MediaAsset;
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
  desktopVideo: "/assets/videos/hero-desktop.mp4",
  mobileVideo: "/assets/videos/hero-mobile.mp4",
  desktopPoster: "/assets/photography/hero-resort-poster.jpg",
  mobilePoster: "/assets/photography/hero-resort-poster.jpg",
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
    src: "/assets/photography/hero-forest-sanctuary.jpg",
    alt: "Vanalya forest pavilion nestled among misty sal trees at golden hour",
    caption: "Sanctuary at first light",
    isTemporary: true,
  },
  intro: {
    src: "/assets/photography/intro-forest-clearing.jpg",
    alt: "Hand-laid stone pathway winding through ferns toward a teak veranda",
    caption: "Morning mist along the sal clearing",
    isTemporary: true,
  },
  cinematic: {
    src: "/assets/photography/cinematic-pavilion-dusk.jpg",
    alt: "Minimalist stone plunge pool and timber pavilion overlooking the forested valley at twilight",
    caption: "Dusk over the Shiwalik ridge",
    isTemporary: true,
  },
} satisfies Record<string, MediaAsset>;

export const accommodations: AccommodationItem[] = [
  {
    id: "canopy-villa",
    slug: "canopy-villa",
    title: "The Canopy Villas",
    category: "Private Forest Residences",
    summary:
      "Elevated timber-and-stone residences opening directly onto the quiet sal canopy.",
    description:
      "Conceived for unhurried privacy, each Canopy Villa pairs seasoned teak joinery and breathable lime plaster with floor-to-ceiling glass thresholds that invite the forest air inside.",
    features: [
      "Private cantilevered timber veranda",
      "Indoor-outdoor rain shower",
      "Handcrafted teak furnishings and raw linen",
      "Dedicated butler service on request",
    ],
    image: {
      src: "/assets/photography/accommodation-canopy-villa.jpg",
      alt: "Canopy Villa bedroom with teak beams, raw ivory linen, and glass doors to a forest deck",
      caption: "Canopy Villa — Interior",
      isTemporary: true,
    },
  },
  {
    id: "riverstone-suite",
    slug: "riverstone-suite",
    title: "Riverstone Pavilions",
    category: "Secluded Garden Suites",
    summary:
      "Grounded in hand-dressed local stone with deep soaking tubs facing undisturbed woodland.",
    description:
      "Tucked beneath mature foliage along the quieter perimeter of the estate, the Riverstone Pavilions offer cool river-stone textures, shaded sit-outs, and deep acoustic stillness.",
    features: [
      "Hand-carved stone soaking bath",
      "Private walled courtyard sit-out",
      "Natural cross-ventilation and forest views",
      "Curated herbal tea pantry",
    ],
    image: {
      src: "/assets/photography/accommodation-riverstone-suite.jpg",
      alt: "Riverstone Pavilion bath with hand-dressed stone walls and forest-facing soaking tub",
      caption: "Riverstone Pavilion — Bath & Lounge",
      isTemporary: true,
    },
  },
];

export const stayCards: StayCardItem[] = [
  {
    id: "stay-canopy",
    title: "The Canopy Villas",
    subtitle: "Elevated teak residences facing the sal woodland",
    href: "/accommodation",
    image: accommodations[0].image,
  },
  {
    id: "stay-riverstone",
    title: "Riverstone Pavilions",
    subtitle: "Hand-dressed stone suites with forest soaking baths",
    href: "/accommodation",
    image: accommodations[1].image,
  },
  {
    id: "stay-verandah",
    title: "Timber Verandahs",
    subtitle: "Shaded outdoor living surrounded by ferns and mist",
    href: "/accommodation",
    image: mediaAssets.intro,
  },
  {
    id: "stay-courtyard",
    title: "Stone Courtyards",
    subtitle: "Quiet sunlit enclosures for unhurried afternoons",
    href: "/gallery",
    image: {
      src: "/assets/photography/gallery-courtyard.jpg",
      alt: "Quiet sandstone courtyard with terracotta planters and afternoon shadows",
      caption: "Afternoon courtyard",
      isTemporary: true,
    },
  },
  {
    id: "stay-plunge",
    title: "Twilight Plunge Pavilion",
    subtitle: "Still water reflecting the Shiwalik forest ridge",
    href: "/experiences",
    image: mediaAssets.cinematic,
  },
];

export const wildernessMarkers: WildernessMarker[] = [
  {
    id: "marker-vanalya",
    title: "Vanalya Resort",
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
      src: "/assets/photography/experience-trail-walk.jpg",
      alt: "Misty forest trail in the Rajaji foothills at dawn",
      caption: "Rajaji forest corridor",
      isTemporary: true,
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
      src: "/assets/photography/experience-forest-dining.jpg",
      alt: "Lantern-lit dining table beneath sal trees at dusk",
      caption: "Lantern-lit forest dining",
      isTemporary: true,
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
      src: "/assets/photography/experience-trail-walk.jpg",
      alt: "Misty forest trail through tall sal trees at dawn",
      caption: "Guided forest walk",
      isTemporary: true,
    },
  },
  {
    id: "exp-row-5",
    number: "05",
    title: "Unwind by the Pool",
    description:
      "As twilight settles over the Shiwalik foothills, cool plunge waters mirror the evening sky beside lantern-lit decks.",
    image: mediaAssets.cinematic,
  },
];

export const stepInsideSpaces: StepInsideSpace[] = [
  {
    id: "space-bedroom",
    label: "Bedroom",
    caption: "Raw ivory linen, teak beams, and floor-to-ceiling forest light.",
    image: accommodations[0].image,
  },
  {
    id: "space-verandah",
    label: "Wooden Verandah",
    caption: "Hand-laid stone paths meeting shaded timber verandas.",
    image: mediaAssets.intro,
  },
  {
    id: "space-bathroom",
    label: "Bathroom",
    caption: "Hand-dressed river stone and deep soaking baths facing woodland.",
    image: accommodations[1].image,
  },
  {
    id: "space-pool",
    label: "Swimming Pool",
    caption: "Minimalist twilight plunge overlooking the forested valley.",
    image: mediaAssets.cinematic,
  },
  {
    id: "space-exterior",
    label: "Resort Exterior",
    caption: "Quiet courtyard architecture softened by earthen planters.",
    image: {
      src: "/assets/photography/gallery-courtyard.jpg",
      alt: "Quiet sandstone courtyard with terracotta planters and weathered teak",
      caption: "Courtyard architecture",
      isTemporary: true,
    },
  },
  {
    id: "space-surroundings",
    label: "Natural Surroundings",
    caption: "Misty sal trails and undisturbed foothills of Uttarakhand.",
    image: {
      src: "/assets/photography/experience-trail-walk.jpg",
      alt: "Misty sal forest trail at sunrise",
      caption: "Rajaji surroundings",
      isTemporary: true,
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
    question: "Where is Vanalya Resort located?",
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
      src: "/assets/photography/experience-forest-dining.jpg",
      alt: "Lantern-lit dining table beneath tall sal trees at dusk",
      caption: "Forest dining",
      isTemporary: true,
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
      src: "/assets/photography/gallery-courtyard.jpg",
      alt: "Quiet sandstone courtyard with terracotta planters",
      caption: "Courtyard light",
      isTemporary: true,
    },
  },
  {
    id: "mom-8",
    title: "Foothill Trails",
    note: "Unhurried morning walks along the quiet edges of Rajaji National Park.",
    tag: "Wilderness",
    image: {
      src: "/assets/photography/experience-trail-walk.jpg",
      alt: "Misty dirt forest trail winding through tall sal trees",
      caption: "Foothill trail",
      isTemporary: true,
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
      src: "/assets/photography/hero-forest-sanctuary.jpg",
      alt: "Misty sal forest clearing at dawn near Rajaji National Park",
      caption: "Morning light in the Rajaji corridor",
      isTemporary: true,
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
      src: "/assets/photography/intro-forest-clearing.jpg",
      alt: "Sunbeams filtering through tall sal trees along a quiet forest path",
      caption: "Canopy edge at sunrise",
      isTemporary: true,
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
      src: "/assets/photography/experience-trail-walk.jpg",
      alt: "Misty dirt trail winding through tall sal trees at dawn",
      caption: "Foothill trail at first light",
      isTemporary: true,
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
      src: "/assets/photography/experience-forest-dining.jpg",
      alt: "Lantern-lit teak dining table set with stoneware beneath tall sal trees at dusk",
      caption: "Evening table in the clearing",
      isTemporary: true,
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
      src: "/assets/photography/gallery-courtyard.jpg",
      alt: "Quiet sandstone courtyard with terracotta planters and warm afternoon shadows",
      caption: "Afternoon courtyard light",
      isTemporary: true,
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
    title: "Sal Canopy Threshold",
    category: "Forest",
    aspect: "portrait",
    image: mediaAssets.intro,
  },
  {
    id: "gal-3",
    title: "Canopy Villa Living",
    category: "Interiors",
    aspect: "landscape",
    image: accommodations[0].image,
  },
  {
    id: "gal-4",
    title: "Riverstone Bath Sanctuary",
    category: "Interiors",
    aspect: "landscape",
    image: accommodations[1].image,
  },
  {
    id: "gal-5",
    title: "Twilight Ridge Pavilion",
    category: "Evenings",
    aspect: "wide",
    image: mediaAssets.cinematic,
  },
  {
    id: "gal-6",
    title: "Lantern Table in the Woods",
    category: "Evenings",
    aspect: "landscape",
    image: experiences[3].image,
  },
  {
    id: "gal-7",
    title: "Misty Foothill Trail",
    category: "Forest",
    aspect: "portrait",
    image: experiences[2].image,
  },
  {
    id: "gal-8",
    title: "Afternoon Courtyard Light",
    category: "Architecture",
    aspect: "landscape",
    image: experiences[4].image,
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
    "Exact arrival coordinates and gate directions are shared upon confirmed reservation to preserve guest privacy.",
  directionsUrl: "https://maps.google.com/?q=Rajaji+National+Park+Uttarakhand+India",
};
