import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/terms",
  title: "Terms & Conditions | Vanalya Farm Stay",
  description:
    "Read Vanalya Farm Stay’s reservation, payment, cancellation, check-in and guest guidelines before booking your forest retreat.",
  imagePath: "/assets/images/resort/vanalya-resort-aerial-hills.webp",
  imageAlt: "Aerial view of Vanalya Farm Stay in the Rajaji foothills",
});

const termsSections: LegalSection[] = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction",
    paragraphs: [
      "Welcome to Vanalya Farm Stay. These terms explain how to enquire, reserve and enjoy your stay, and what you can expect from us.",
      "Please read these terms and the booking details shared by our team before confirming your reservation. In these terms, “we” and “our” refer to the operator of Vanalya Farm Stay.",
    ],
  },
  {
    id: "property-information",
    number: "2",
    title: "Property Information",
    paragraphs: [
      "Vanalya Farm Stay is located in Village Bukandi, Rishikesh, Uttarakhand - 246121, India, in the Rajaji National Park region.",
      "Please contact our team before travelling for the exact location, the recommended route and any pickup requirements.",
    ],
  },
  {
    id: "reservation-enquiries",
    number: "3",
    title: "Reservation Enquiries",
    paragraphs: [
      "A website, WhatsApp or telephone enquiry is a request, not a confirmed booking. Our team will check availability and share your stay details in writing.",
      "Please confirm your reservation with our team before making travel arrangements.",
    ],
  },
  {
    id: "check-in-and-check-out",
    number: "4",
    title: "Check-in and Check-out",
    paragraphs: [
      "Standard check-in: 12:00 PM (noon).",
      "Standard check-out: 12:00 PM (noon).",
      "Please request early check-in or late check-out in advance. These are subject to availability and any agreed charges. Bring the valid identification required for guest registration.",
    ],
  },
  {
    id: "accommodation-and-pricing",
    number: "5",
    title: "Accommodation and Pricing",
    paragraphs: [
      "Rates depend on your selected accommodation, dates and number of guests. Before you confirm, we will share the total price, applicable taxes, included services and any extra charges.",
      "Only the accommodation, guest count and services confirmed in writing are included in your booking. Any additional services or changes must be agreed with you before charging.",
    ],
  },
  {
    id: "booking-and-payments",
    number: "6",
    title: "Booking and Payments",
    paragraphs: [
      "Reservations must be made by an adult. Before payment, we will share a written quote with the total price, payment method, advance (if any), balance due date and cancellation terms.",
      "Your booking is confirmed only when we send written confirmation and the agreed booking requirements are met. Pay using details verified on our official reservation number. Keep your receipt. Never share an OTP or PIN.",
    ],
  },
  {
    id: "cancellation-rescheduling-and-refunds",
    number: "7",
    title: "Cancellation, Rescheduling and Refunds",
    paragraphs: [
      "Please contact us in writing as soon as your plans change. Before you pay, we will share the cancellation deadline, cancellation or no-show charges, rescheduling options, refund eligibility and refund processing time.",
      "If we cannot provide your confirmed stay, we will offer a suitable alternative for your approval or refund the amount paid for services not provided, subject to applicable law.",
      "If severe weather, unsafe access or other events beyond reasonable control affect your stay, we will contact you about safe alternatives, rescheduling or refunds. Your legal rights remain protected.",
    ],
  },
  {
    id: "children-and-pets",
    number: "8",
    title: "Children and Pets",
    paragraphs: [
      "Families are welcome. Share the number of adults and children so we can confirm suitable rooms, occupancy limits and any child or extra-bed charges.",
      "Children must be accompanied and supervised by a responsible adult, especially near water and outdoor areas. If travelling with a pet, please obtain written approval and confirm any conditions before booking.",
    ],
  },
  {
    id: "property-guidelines",
    number: "9",
    title: "Property Guidelines",
    paragraphs: [
      "Respect other guests, local communities, the forest, occupancy limits and staff guidance. Do not litter, damage the property, disturb wildlife or enter restricted areas. Any reasonable damage charge must be explained and supported. Ask us about visitor, event, smoking and other house rules in advance.",
    ],
  },
  {
    id: "nature-and-outdoor-experiences",
    number: "10",
    title: "Nature and Outdoor Experiences",
    paragraphs: [
      "Forest routes, waterfalls, pools and activities depend on weather, water levels and local restrictions. Follow staff safety instructions and use only open areas. Never approach or feed wildlife. Supervise children closely near water.",
      "Activities may be paused for safety; wildlife sightings are not guaranteed. Ask us about access, transport, activity requirements and mobility or medical needs before travelling.",
    ],
  },
  {
    id: "website-information",
    number: "11",
    title: "Website Information",
    paragraphs: [
      "We aim to keep our website information accurate. Natural scenery and available outdoor experiences may vary with the season. If you have a specific room, facility, dietary or accessibility requirement, please confirm it in writing before booking.",
    ],
  },
  {
    id: "website-content",
    number: "12",
    title: "Website Content",
    paragraphs: [
      "The brand, photographs, videos, illustrations and other website content belong to their respective rights holders. They may not be reused for commercial purposes without permission, except where allowed by law.",
    ],
  },
  {
    id: "third-party-services",
    number: "13",
    title: "Third-Party Services",
    paragraphs: [
      "We may use services such as WhatsApp, maps and transport providers. They have their own terms and privacy practices. We will explain separately arranged services and charges before you agree. Our legal responsibilities remain unchanged.",
    ],
  },
  {
    id: "applicable-law-and-consumer-rights",
    number: "14",
    title: "Applicable Law and Consumer Rights",
    paragraphs: [
      "These terms are governed by applicable Indian law. Please contact our team about any concern with your booking or stay. These terms do not restrict your consumer rights or access to the appropriate legal or consumer complaint process.",
    ],
  },
  {
    id: "updates-to-these-terms",
    number: "15",
    title: "Updates to These Terms",
    paragraphs: [
      "We may update these terms from time to time. The latest version and its date will be shown here. Any changes will not override the terms already agreed for your confirmed booking unless agreed with you or required by law.",
    ],
  },
  {
    id: "contact-us",
    number: "16",
    title: "Contact Us",
    paragraphs: [
      "For reservation assistance, changes to your booking, questions or concerns, please contact our team.",
    ],
    customContactBlock: (
      <div className="space-y-4">
        <address className="not-italic border-l-2 border-[#C9B58A] pl-5 py-1 space-y-1.5 text-[15px] leading-relaxed text-[#172D1D]">
          <p>
            Vanalya Farm Stay, Village Bukandi, Rishikesh, Uttarakhand - 246121,
            India.
          </p>
          <p>
            Reservations and WhatsApp:{" "}
            <a
              href={siteConfig.contact.phoneHref}
              className="font-medium underline underline-offset-4 hover:text-[#354C32]"
            >
              +91 84499 99991
            </a>
            <span className="mx-2 text-[#899174]">|</span>
            <a
              href={siteConfig.contact.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-4 hover:text-[#354C32]"
            >
              WhatsApp
            </a>
          </p>
        </address>
        <p className="text-[15px] leading-[1.82] text-[#262D28]/90">
          For details about how we handle your personal information, please read
          our{" "}
          <Link
            href="/privacy-policy"
            className="text-[#18351F] font-medium underline underline-offset-4 hover:text-[#354C32]"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      eyebrow="LEGAL"
      title="Terms & Conditions"
      brandLabel="Vanalya Farm Stay"
      lastUpdated="22 December 2026"
      sections={termsSections}
    />
  );
}
