/**
 * Dedicated content & approved local WebP photography for /about.
 * Every image originates exclusively from public/assets/images/resort/ with zero duplicates across sections.
 */

export interface AboutPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface LuxuryGalleryItem {
  id: string;
  label: string;
  caption: string;
  photo: AboutPhoto;
}

export interface AboutExperienceItem {
  number: string;
  title: string;
  description: string;
  caption: string;
  photo: AboutPhoto | null;
}

export const aboutMedia = {
  heroAerial: {
    src: "/assets/images/resort/vanalya-resort-dusk-clearing-aerial.webp",
    alt: "Aerial dusk view of Vanalya Farm Stay glowing warmly inside a forested clearing in Uttarakhand",
    caption: "Evening light over the clearing",
  },
  storyLandscape: {
    src: "/assets/images/resort/vanalya-shiwalik-golden-hour.webp",
    alt: "Golden hour mist drifting over the forested Shiwalik hills surrounding Vanalya Farm Stay",
    caption: "First light along the Shiwalik ridge",
  },
  storyPortrait: {
    src: "/assets/images/resort/vanalya-veranda-reading-portrait.webp",
    alt: "Guest reading peacefully in a robe on the shaded timber veranda at Vanalya Farm Stay",
    caption: "Unhurried mornings on the veranda",
  },
  forestBackdrop: {
    src: "/assets/images/resort/vanalya-forest-canopy-overhead.webp",
    alt: "Overhead view of dense green forest canopy framing the natural setting around Vanalya",
    caption: "Beneath the woodland canopy",
  },
  forestInset: {
    src: "/assets/images/resort/vanalya-forest-stream-stillness.webp",
    alt: "Still natural forest stream flowing quietly among mossy rocks and green foliage",
    caption: "Quiet Forest Waters",
  },
  offroadPrimary: {
    src: "/assets/images/family/vanalya-family-offroad-arrival.webp",
    alt: "Visiting family smiling beside their SUVs on the forested approach trail leading to Vanalya Farm Stay",
    caption: "The approach through the trees",
  },
  offroadSecondary: {
    src: "/assets/images/resort/vanalya-woodland-slope-trees.webp",
    alt: "Woodland slope covered in mature trees along the natural terrain surrounding the estate",
    caption: "Changing hillside terrain",
  },
  closingRidge: {
    src: "/assets/images/resort/vanalya-ridge-sunset-clouds.webp",
    alt: "Golden sunset clouds above layered green Himalayan foothills seen from the Vanalya ridge",
    caption: "Dusk across the valley",
  },
} satisfies Record<string, AboutPhoto>;

export const luxuryGalleryItems: LuxuryGalleryItem[] = [
  {
    id: "verandah",
    label: "Cottage Verandahs",
    caption: "Morning tea with forest views.",
    photo: {
      src: "/assets/images/resort/vanalya-rattan-veranda-seating.webp",
      alt: "Rattan chairs and wooden table arranged along the shaded cottage veranda at Vanalya",
      caption: "Morning tea with forest views.",
    },
  },
  {
    id: "pool",
    label: "Hillside Pool",
    caption: "A refreshing swim among the hills.",
    photo: {
      src: "/assets/images/resort/vanalya-pool-misty-hills-view.webp",
      alt: "Outdoor swimming pool at Vanalya Farm Stay overlooking misty green forested hills",
      caption: "A refreshing swim among the hills.",
    },
  },
  {
    id: "gardens",
    label: "Courtyard & Pond",
    caption: "A quiet corner for conversation.",
    photo: {
      src: "/assets/images/resort/vanalya-duck-pond-courtyard.webp",
      alt: "Tranquil duck pond and garden courtyard nestled among lush trees at Vanalya",
      caption: "A quiet corner for conversation.",
    },
  },
  {
    id: "details",
    label: "Thoughtful Details",
    caption: "Small comforts, thoughtfully chosen.",
    photo: {
      src: "/assets/images/resort/vanalya-suite-tea-kettle.webp",
      alt: "Warm in-room tea kettle setup inside a 1BHK villa at Vanalya Farm Stay",
      caption: "Small comforts, thoughtfully chosen.",
    },
  },
  {
    id: "bedroom-interiors",
    label: "Bedroom Interiors",
    caption: "Restful nights and unhurried mornings.",
    photo: {
      src: "/assets/images/resort/vanalya-villa-bedroom-interior.webp",
      alt: "Warm villa bedroom interior with king-size bed, timber ceiling, cane seating, and forest-facing window at Vanalya Farm Stay",
      caption: "Restful nights and unhurried mornings.",
    },
  },
  {
    id: "bathroom-interiors",
    label: "Bathroom Interiors",
    caption: "A thoughtful space to refresh and unwind.",
    photo: {
      src: "/assets/images/resort/vanalya-suite-bathroom-interior.webp",
      alt: "Tiled villa bathroom interior with wooden vanity, vessel sink, mirror, and rain shower at Vanalya Farm Stay",
      caption: "A thoughtful space to refresh and unwind.",
    },
  },
];

export const aboutExperiences: AboutExperienceItem[] = [
  {
    number: "01",
    title: "Forest Mornings",
    description: "Wake to birdsong beneath a canopy of green.",
    caption: "The Forest Wakes",
    photo: {
      src: "/assets/images/resort/vanalya-forest-woodland-stream.webp",
      alt: "Clear woodland stream winding through lush forest greenery near Vanalya Farm Stay",
      caption: "The Forest Wakes",
    },
  },
  {
    number: "02",
    title: "Comfort in Nature",
    description: "Retreat to your own private 1BHK villa.",
    caption: "A Place of Your Own",
    photo: {
      src: "/assets/images/resort/vanalya-villa-bedroom-interior.webp",
      alt: "Warm villa bedroom interior with king-size bed, timber ceiling, cane seating, and forest-facing window at Vanalya Farm Stay",
      caption: "A Place of Your Own",
    },
  },
  {
    number: "03",
    title: "Seasonal Waterfall Access",
    description: "Take a quiet moment by the falling water.",
    caption: "By the Waterfall",
    photo: {
      src: "/assets/images/resort/vanalya-seasonal-waterfall.webp",
      alt: "Natural tiered forest waterfall surrounded by mossy boulders and green canopy in the Shiwalik foothills",
      caption: "By the Waterfall",
    },
  },
  {
    number: "04",
    title: "Mindful Moments",
    description: "Read, reflect or simply enjoy the stillness.",
    caption: "A Quiet Moment",
    photo: {
      src: "/assets/images/resort/vanalya-lawn-yoga-morning.webp",
      alt: "Open green lawn at Vanalya Farm Stay set for quiet morning yoga and reflection",
      caption: "A Quiet Moment",
    },
  },
  {
    number: "05",
    title: "The Off-Road Journey",
    description: "Follow the off-road approach into the forest.",
    caption: "The Forest Approach",
    photo: {
      src: "/assets/images/resort/vanalya-forest-rock-clearing.webp",
      alt: "Natural rocky clearing and raw woodland terrain surrounding Vanalya Farm Stay",
      caption: "The Forest Approach",
    },
  },
  {
    number: "06",
    title: "Warm Hospitality",
    description:
      "Warm welcomes, fireside conversations and little moments that make you feel at home.",
    caption: "Warm Moments by the Fire",
    photo: {
      src: "/assets/images/family/vanalya-family-bonfire-evening.webp",
      alt: "Father and young daughter sharing a warm high-five beside the glowing bonfire at Vanalya Farm Stay",
      caption: "Warm Moments by the Fire",
    },
  },
  {
    number: "07",
    title: "At Your Own Pace",
    description:
      "Play together on the lawn, enjoy the fresh forest air or simply spend the afternoon doing what you love.",
    caption: "Playful Afternoons in Nature",
    photo: {
      src: "/assets/images/family/vanalya-family-badminton-action.webp",
      alt: "Child watching a shuttlecock mid-air while playing badminton with family on the lawn at Vanalya Farm Stay",
      caption: "Playful Afternoons in Nature",
    },
  },
];
