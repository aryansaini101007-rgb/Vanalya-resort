import type { Metadata } from "next";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing website use, reservation enquiries, and stays at Vanalya Resort, Rishikesh, Uttarakhand.",
  alternates: { canonical: "/terms" },
};

const termsSections: LegalSection[] = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction",
    paragraphs: [
      "Welcome to Vanalya Resort.",
      "These Terms and Conditions provide information regarding the use of our website, reservation enquiries and the general booking process.",
      "Guests are encouraged to review all applicable booking conditions directly with resort management before confirming their stay.",
    ],
  },
  {
    id: "resort-information",
    number: "2",
    title: "Resort Information",
    paragraphs: [
      "Vanalya Resort is located at 1.5 km from Vindhya Wasini Temple, Village Bukandi, Rajaji National Park, Rishikesh, Uttarakhand – 246121, India.",
      "For assistance with directions or arrival arrangements, please contact resort management directly.",
    ],
  },
  {
    id: "reservation-enquiries",
    number: "3",
    title: "Reservation Enquiries",
    paragraphs: [
      "Our website provides visitors with the facility to explore the property and submit reservation enquiries.",
      "Submitting an enquiry through the website, WhatsApp or telephone does not automatically confirm a reservation or guarantee accommodation availability.",
      "Guests should obtain explicit booking confirmation from Vanalya Resort management before making travel arrangements.",
    ],
  },
  {
    id: "check-in-check-out",
    number: "4",
    title: "Check-In and Check-Out",
    bullets: [
      `Standard Check-in Time: ${siteConfig.timings.checkInDisplay}`,
      `Standard Check-out Time: ${siteConfig.timings.checkOutDisplay}`,
    ],
    trailingParagraphs: [
      "For early check-in, late check-out or specific arrival requirements, guests are requested to contact resort management in advance.",
    ],
  },
  {
    id: "accommodation-pricing",
    number: "5",
    title: "Accommodation and Pricing",
    paragraphs: [
      "Guests are requested to contact Vanalya Resort management directly for current accommodation rates, availability, package inclusions and any applicable charges.",
      "Please confirm all relevant details before proceeding with a reservation.",
    ],
  },
  {
    id: "booking-payment",
    number: "6",
    title: "Booking and Payment Information",
    paragraphs: [
      "For information regarding booking procedures, advance payments, accepted payment methods and payment schedules, please contact Vanalya Resort management directly.",
      "Guests should verify payment details through the official contact numbers provided on this website before making any payment.",
    ],
  },
  {
    id: "cancellation-refunds",
    number: "7",
    title: "Cancellation, Rescheduling and Refunds",
    paragraphs: [
      "For information regarding cancellation conditions, rescheduling requests, refund eligibility, applicable charges and refund processing timelines, please contact Vanalya Resort management directly.",
      "Guests are encouraged to obtain and review the applicable booking and cancellation conditions before confirming their reservation or making any payment.",
      "Nothing in these terms limits any rights available to guests under applicable law.",
    ],
  },
  {
    id: "children-pets",
    number: "8",
    title: "Children and Pets",
    paragraphs: [
      "Guests travelling with children or pets are requested to contact resort management before confirming their reservation.",
      "Please confirm the applicable accommodation arrangements, permissions, restrictions and any additional charges directly with management.",
    ],
  },
  {
    id: "property-guidelines",
    number: "9",
    title: "Property Guidelines",
    paragraphs: [
      "Guests are encouraged to respect the natural surroundings, the property and the comfort of other visitors.",
      "For information regarding specific property guidelines, permitted activities, dining arrangements and other requirements, please contact resort management before your visit.",
    ],
  },
  {
    id: "nature-outdoor",
    number: "10",
    title: "Nature and Outdoor Experiences",
    paragraphs: [
      "Vanalya Resort is situated in a natural environment.",
      "Guests are encouraged to exercise reasonable care while exploring outdoor surroundings and to follow any safety instructions communicated by resort management.",
      "For information regarding outdoor experiences, accessibility, travel conditions and activity arrangements, please contact the resort directly.",
    ],
  },
  {
    id: "website-information",
    number: "11",
    title: "Website Information",
    paragraphs: [
      "The website is intended to provide general information about Vanalya Resort, its surroundings and available experiences.",
      "Natural surroundings and seasonal conditions may vary throughout the year.",
      "Guests should confirm any specific accommodation, facility or accessibility requirements with resort management before booking.",
    ],
  },
  {
    id: "website-content",
    number: "12",
    title: "Website Content",
    paragraphs: [
      "The photographs, branding, illustrations, videos and other original content displayed on this website belong to their respective rights holders.",
      "Unauthorised commercial reproduction or distribution is prohibited except where permitted by applicable law.",
    ],
  },
  {
    id: "third-party-services",
    number: "13",
    title: "Third-Party Services",
    paragraphs: [
      "Our website may provide links to third-party communication services, including WhatsApp.",
      "Use of these platforms is governed by their respective terms and privacy policies.",
    ],
  },
  {
    id: "applicable-law",
    number: "14",
    title: "Applicable Law and Consumer Rights",
    paragraphs: [
      "These terms are subject to applicable laws of India.",
      "Nothing in these Terms and Conditions is intended to exclude, restrict or waive any statutory rights or protections available to guests under applicable law.",
    ],
  },
  {
    id: "updates",
    number: "15",
    title: "Updates to These Terms",
    paragraphs: [
      "These Terms and Conditions may be updated periodically. The latest version will be available on this page.",
    ],
  },
  {
    id: "contact-us",
    number: "16",
    title: "Contact Us",
    paragraphs: [
      "For reservation assistance, booking conditions, property policies or any clarification regarding these terms, please contact:",
    ],
    includeContactBlock: true,
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      lastUpdated={siteConfig.legal.lastUpdated}
      sections={termsSections}
    />
  );
}
