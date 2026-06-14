import { CtaSection } from "@/app/shared/components";
import { ContactUs } from "@/features/contact";
import logo from "@/assets/Logo.png"
import button from "@/assets/Button.png";

const CTA_CARDS = [
  {
    id: "resource-access",
    title: "Resource Access",
    description:
      "Visitors can access a wide range of resources, including ebooks, whitepapers, reports.",
  },
  {
    id: "community-forum",
    title: "Community Forum",
    description:
      "Join our active community forum to discuss industry trends and collaborate with peers.",
  },
  {
    id: "tech-events",
    title: "Tech Events",
    description:
      "Stay updated on upcoming tech events, webinars and conferences to enhance your knowledge.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-[#141414] w-full">
    <ContactUs />
    <CtaSection
        logo={logo}
        logoAlt="FutureTech logo"
        badge="Learn, Connect, and Innovate"
        heading="Be Part of the Future Tech Revolution"
        description="Immerse yourself in the world of future technology. Explore our comprehensive resources, connect with fellow tech enthusiasts, and drive innovation in the industry. Join a dynamic community of forward-thinkers."
        cards={CTA_CARDS}
        arrowIcon={button}
        className=""
    />
    </div>
  );
}