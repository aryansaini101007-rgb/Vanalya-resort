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
  photo: AboutPhoto;
}

export const aboutMedia = {
  heroAerial: {
    src: "/assets/images/resort/vanalya-resort-dusk-clearing-aerial.webp",
    alt: "Aerial dusk view of Vanalya Resort glowing warmly inside a forested clearing in Uttarakhand",
    caption: "Evening light over the clearing",
  },
  storyLandscape: {
    src: "/assets/images/resort/vanalya-shiwalik-golden-hour.webp",
    alt: "Golden hour mist drifting over the forested Shiwalik hills surrounding Vanalya Resort",
    caption: "First light along the Shiwalik ridge",
  },
  storyPortrait: {
    src: "/assets/images/resort/vanalya-veranda-reading-portrait.webp",
    alt: "Guest reading peacefully in a robe on the shaded timber veranda at Vanalya Resort",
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
    caption: "Quiet forest waters",
  },
  offroadPrimary: {
    src: "/assets/images/resort/vanalya-forest-stone-path.webp",
    alt: "Textured hillside approach trail bordered by palms and forest trees leading toward Vanalya",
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
    caption: "Woven rattan seating framed by warm timber and open forest air.",
    photo: {
      src: "/assets/images/resort/vanalya-rattan-veranda-seating.webp",
      alt: "Rattan chairs and wooden table arranged along the shaded cottage veranda at Vanalya",
      caption: "Private timber veranda",
    },
  },
  {
    id: "pool",
    label: "Hillside Pool",
    caption: "Cool water looking straight across misty green ridges.",
    photo: {
      src: "/assets/images/resort/vanalya-pool-misty-hills-view.webp",
      alt: "Outdoor swimming pool at Vanalya Resort overlooking misty green forested hills",
      caption: "Poolside ridge views",
    },
  },
  {
    id: "gardens",
    label: "Courtyard & Pond",
    caption: "Quiet garden enclosures shaped by water, stone, and foliage.",
    photo: {
      src: "/assets/images/resort/vanalya-duck-pond-courtyard.webp",
      alt: "Tranquil duck pond and garden courtyard nestled among lush trees at Vanalya",
      caption: "Garden courtyard pond",
    },
  },
  {
    id: "details",
    label: "Thoughtful Details",
    caption: "Simple comforts arranged quietly inside every stay.",
    photo: {
      src: "/assets/images/resort/vanalya-suite-tea-kettle.webp",
      alt: "Warm in-room tea kettle setup inside a cottage suite at Vanalya Resort",
      caption: "Morning tea service",
    },
  },
];

export const aboutExperiences: AboutExperienceItem[] = [
  {
    number: "01",
    title: "Forest & Jungle Living",
    description:
      "Wake to birdsong and discover the beauty of life surrounded by greenery.",
    photo: {
      src: "/assets/images/resort/vanalya-forest-woodland-stream.webp",
      alt: "Clear woodland stream winding through lush forest greenery near Vanalya Resort",
      caption: "Living alongside the forest",
    },
  },
  {
    number: "02",
    title: "Luxury Farm Stay",
    description:
      "Enjoy the comfort of a private countryside escape with thoughtful hospitality.",
    photo: {
      src: "/assets/images/resort/vanalya-cottage-exterior-front.webp",
      alt: "Front exterior of a forest cottage at Vanalya Resort with warm timber veranda",
      caption: "Private countryside cottages",
    },
  },
  {
    number: "03",
    title: "Peaceful Retreat",
    description:
      "Leave behind the noise of everyday life and settle into a quieter rhythm.",
    photo: {
      src: "/assets/images/resort/vanalya-pond-edge-morning.webp",
      alt: "Calm morning light reflecting across the quiet pond edge at Vanalya Resort",
      caption: "Stillness by the water",
    },
  },
  {
    number: "04",
    title: "Mindfulness & Rejuvenation",
    description:
      "Make time for reflection, relaxation and meaningful moments in nature.",
    photo: {
      src: "/assets/images/resort/vanalya-lawn-yoga-morning.webp",
      alt: "Open green lawn at Vanalya Resort set for quiet morning yoga and reflection",
      caption: "Morning stillness on the lawn",
    },
  },
  {
    number: "05",
    title: "Off-Roading Adventures",
    description:
      "Discover the adventurous character of the countryside on your journey to Vanalya.",
    photo: {
      src: "/assets/images/resort/vanalya-forest-rock-clearing.webp",
      alt: "Natural rocky clearing and raw woodland terrain surrounding Vanalya Resort",
      caption: "Beyond the familiar road",
    },
  },
  {
    number: "06",
    title: "Warm & Personal Hospitality",
    description:
      "Experience the care and attention that make a stay feel like home.",
    photo: {
      src: "/assets/images/resort/vanalya-dining-thali-served.webp",
      alt: "Freshly prepared traditional thali meal served warmly on a wooden table at Vanalya",
      caption: "Carefully prepared seasonal meals",
    },
  },
  {
    number: "07",
    title: "Slow Living",
    description:
      "Enjoy unhurried mornings, quiet afternoons and beautiful evenings.",
    photo: {
      src: "/assets/images/resort/vanalya-veranda-tea-view.webp",
      alt: "Quiet afternoon tea view from the timber veranda overlooking greenery at Vanalya",
      caption: "Time moving a little slower",
    },
  },
];
