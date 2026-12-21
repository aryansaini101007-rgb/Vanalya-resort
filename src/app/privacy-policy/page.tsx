import type { Metadata } from "next";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Vanalya Resort website, contact enquiries, and WhatsApp reservation requests.",
  alternates: { canonical: "/privacy-policy" },
};

const privacySections: LegalSection[] = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction",
    paragraphs: [
      "At Vanalya Resort, we value your privacy and understand the importance of protecting your personal information.",
      "This Privacy Policy explains how personal information may be handled when you visit our website, contact us, submit a reservation enquiry or communicate with our team.",
    ],
  },
  {
    id: "information-you-provide",
    number: "2",
    title: "Information You Provide",
    paragraphs: [
      "When you contact Vanalya Resort or submit a reservation enquiry, you may choose to provide information such as:",
    ],
    bullets: [
      "Full name",
      "Contact number",
      "Preferred check-in date",
      "Preferred check-out date",
      "Number of guests",
      "Accommodation preferences",
      "Special requests",
      "Other information voluntarily shared during your enquiry",
    ],
    trailingParagraphs: [
      "Please avoid sharing sensitive financial information, passwords, payment credentials or unnecessary identification documents through general enquiry forms.",
    ],
  },
  {
    id: "how-information-is-used",
    number: "3",
    title: "How Your Information Is Used",
    paragraphs: ["Information provided through enquiries may be used to:"],
    bullets: [
      "Respond to your questions.",
      "Communicate accommodation availability.",
      "Share pricing and booking information.",
      "Assist with reservation requests.",
      "Coordinate arrival arrangements.",
      "Address specific guest requirements.",
      "Respond to customer support requests.",
    ],
  },
  {
    id: "whatsapp-enquiries",
    number: "4",
    title: "WhatsApp and Reservation Enquiries",
    paragraphs: [
      "Our website allows visitors to initiate reservation enquiries and communicate with Vanalya Resort through WhatsApp.",
      "When you use this facility, the information you enter may be included in a prefilled WhatsApp message. You can review and edit the message before sending it.",
      "WhatsApp is a third-party communication platform and processes information according to its own privacy policy and terms of service. We encourage visitors to review the applicable privacy practices of third-party platforms before sharing personal information.",
    ],
  },
  {
    id: "website-technologies",
    number: "5",
    title: "Website Technologies",
    paragraphs: [
      "Our website may use technical resources necessary for its operation, security and functionality.",
      "Based on the current website implementation, this site does not operate user accounts, does not use a backend reservation database, and does not embed third-party advertising trackers or analytics cookies. Enquiry form validation runs in your browser, and entered details are only placed into a WhatsApp link when you intentionally submit the form. Hosting infrastructure (such as server delivery logs) may process standard technical request metadata such as IP address, browser type, and timestamp to deliver and secure the website.",
    ],
  },
  {
    id: "information-handling",
    number: "6",
    title: "Information Handling",
    paragraphs: [
      "Personal information shared during enquiries and reservations may be handled through the communication channels used to contact Vanalya Resort.",
      "For information regarding how your details are handled, retained or shared, you may contact resort management directly using the contact details provided below.",
    ],
  },
  {
    id: "privacy-requests",
    number: "7",
    title: "Privacy Requests",
    paragraphs: [
      "If you have questions regarding your personal information, or wish to request access, correction or deletion where applicable, please contact Vanalya Resort management.",
      "Requests will be considered in accordance with applicable law and any relevant legal obligations.",
    ],
  },
  {
    id: "third-party-platforms",
    number: "8",
    title: "Third-Party Platforms",
    paragraphs: [
      "Our website may provide access to external communication platforms and other third-party services.",
      "These platforms operate under their own terms and privacy policies. Visitors are encouraged to review those policies before using such services.",
    ],
  },
  {
    id: "updates",
    number: "9",
    title: "Updates to This Privacy Policy",
    paragraphs: [
      "This Privacy Policy may be updated periodically to reflect changes in website functionality, business practices or applicable legal requirements.",
      "Any revised version will be made available on this page.",
    ],
  },
  {
    id: "contact-us",
    number: "10",
    title: "Contact Us",
    paragraphs: [
      "For privacy-related questions, requests or concerns, please contact:",
    ],
    includeContactBlock: true,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated={siteConfig.legal.lastUpdated}
      sections={privacySections}
    />
  );
}
