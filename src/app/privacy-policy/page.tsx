import type { Metadata } from "next";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy | Vanalya Farm Stay",
  description:
    "Learn how Vanalya Farm Stay handles personal information, WhatsApp reservation enquiries, website data and privacy requests.",
  imagePath: "/assets/images/resort/vanalya-resort-aerial-hills.webp",
  imageAlt: "Aerial view of Vanalya Farm Stay in the Rajaji foothills",
});

const privacySections: LegalSection[] = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction",
    paragraphs: [
      "Vanalya Farm Stay respects your privacy. This policy explains how we handle your personal information when you visit our website, contact us, enquire about a stay or make a reservation.",
      "In this policy, “we” and “our” refer to the operator of Vanalya Farm Stay.",
    ],
  },
  {
    id: "information-we-collect",
    number: "2",
    title: "Information We Collect",
    paragraphs: [
      "When you contact us or enquire about a reservation, we may receive:",
    ],
    bullets: [
      "Your name, phone or WhatsApp number and email address, if provided.",
      "Your travel dates, number of adults and children, room and arrival preferences.",
      "Special requests, messages and, where applicable, booking and payment confirmation details.",
    ],
    trailingParagraphs: [
      "Please share only what is needed for your stay. Do not send passwords, OTPs or card details. Booking enquiries should be made by an adult. Please do not share children’s personal details unless necessary and with the required parent or guardian consent.",
    ],
  },
  {
    id: "how-we-use-your-information",
    number: "3",
    title: "How We Use Your Information",
    paragraphs: [
      "We use your information to respond to enquiries, share availability and prices, manage reservations, arrange your arrival, assist during your stay and meet our legal obligations.",
      "We use your contact details for booking-related communication. Promotional messages are sent only if you separately agree to receive them. You can opt out at any time. Without necessary details, we may not be able to complete your request.",
    ],
  },
  {
    id: "whatsapp-and-reservation-enquiries",
    number: "4",
    title: "WhatsApp and Reservation Enquiries",
    paragraphs: [
      "When you select Continue to WhatsApp, the details you entered are included in a prepared WhatsApp message. You can review and edit the message before sending it to our team.",
      <>
        Sending an enquiry does not confirm a booking. WhatsApp handles
        information according to{" "}
        <a
          href="https://www.whatsapp.com/legal/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#18351F] font-medium underline underline-offset-4 hover:text-[#354C32]"
        >
          its own privacy policy
        </a>
        . You can also call us directly if you prefer not to use WhatsApp.
      </>,
    ],
  },
  {
    id: "website-technologies",
    number: "5",
    title: "Website Technologies",
    paragraphs: [
      "Technical information such as your IP address, browser type, device details, pages requested and access times may be processed to deliver, maintain and protect our website.",
      "Essential browser storage may be used to keep the website working. If optional analytics or advertising technologies are introduced, we will explain them here and provide any choices required by law.",
    ],
  },
  {
    id: "sharing-retention-and-security",
    number: "6",
    title: "Sharing, Retention and Security",
    paragraphs: [
      "We limit access to your information to team members and service providers who need it to assist with enquiries, bookings, arrival arrangements, communication or website operation. We may share information with authorities if required by law.",
      "We keep information for as long as necessary to fulfil those purposes, maintain required records and resolve disputes. We then delete or anonymise it as appropriate, subject to legal requirements.",
      "We take reasonable steps to protect personal information. If a data breach occurs, we will respond and provide any notifications required by law.",
    ],
  },
  {
    id: "your-privacy-choices-and-requests",
    number: "7",
    title: "Your Privacy Choices and Requests",
    paragraphs: [
      "You may contact us to access information about your personal data, correct or update it, request deletion, withdraw consent, raise a complaint or nominate another person to exercise your rights, where applicable.",
      "To make a request, use the contact details in Section 10. We may ask you to verify your identity. We will respond in accordance with applicable law. If your complaint remains unresolved, you may approach the relevant authority where the law allows.",
    ],
  },
  {
    id: "third-party-platforms",
    number: "8",
    title: "Third-Party Platforms",
    paragraphs: [
      "Our website may link to services such as WhatsApp and online maps. Those services have their own privacy policies. We encourage you to review them before sharing information.",
      "Some providers may process information in other countries. Any sharing of personal information by us will be subject to applicable legal requirements.",
    ],
  },
  {
    id: "updates-to-this-privacy-policy",
    number: "9",
    title: "Updates to This Privacy Policy",
    paragraphs: [
      "We may update this policy when our services, website or legal obligations change. We will publish the revised policy on this page with the updated date and provide any additional notice or consent required by law.",
    ],
  },
  {
    id: "contact-us",
    number: "10",
    title: "Contact Us",
    paragraphs: [
      "For questions, requests or complaints about your privacy, please contact the privacy contact at Vanalya Farm Stay.",
    ],
    customContactBlock: (
      <div className="space-y-4">
        <address className="not-italic border-l-2 border-[#C9B58A] pl-5 py-1 space-y-1.5 text-[15px] leading-relaxed text-[#172D1D]">
          <p>
            Call or WhatsApp:{" "}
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
          <p className="font-serif text-xl text-[#18351F] pt-1">
            Vanalya Farm Stay
          </p>
          <p>Village Bukandi, Rishikesh</p>
          <p>Uttarakhand - 246121, India</p>
        </address>
        <p className="text-[15px] leading-[1.82] text-[#262D28]/90">
          Please mention “Privacy Request” when contacting us so we can assist
          you.
        </p>
      </div>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow="LEGAL"
      title="Privacy Policy"
      brandLabel="Vanalya Farm Stay"
      lastUpdated="22 December 2026"
      sections={privacySections}
    />
  );
}
