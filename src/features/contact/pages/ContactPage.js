import { ContactInfoBar, ContactForm, FAQSection } from "../components";

export default function ContactPage() {
  return (
    <div className="bg-[#0e0e0e] min-h-screen pt-20">
      <div className="max-w-[1440px] mx-auto">
        <ContactInfoBar />
        <ContactForm />
        <FAQSection />
      </div>
    </div>
  );
}