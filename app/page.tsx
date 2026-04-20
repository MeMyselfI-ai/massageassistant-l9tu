import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import Problem from "@/components/Problem";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Script from "next/script";

const CTA_URL = "https://virtualassistant.com.au";

export default function Home() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Massage Assistant",
    url: "https://massageassistant.com.au",
    description:
      "AI-powered virtual receptionist built for Australian massage therapists and studios.",
    areaServed: "AU",
    sameAs: ["https://virtualassistant.com.au"],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is Massage Assistant suitable for solo massage therapists?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Whether you're a solo remedial massage therapist renting a room, or running a multi-therapist studio, Massage Assistant scales with you. Many of our clients start as sole operators and add more therapists later.",
        },
      },
      {
        "@type": "Question",
        name: "Does it integrate with my existing booking software?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Massage Assistant integrates with popular Australian booking platforms including Cliniko, Timely, Pabau, Power Diary, and Google Calendar. We'll handle the integration during onboarding.",
        },
      },
      {
        "@type": "Question",
        name: "Can it take health fund or HICAPS-related enquiries?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The AI receptionist can answer routine questions about rebates, provider numbers, and HICAPS, then forward complex cases to you by SMS or email.",
        },
      },
      {
        "@type": "Question",
        name: "What happens if a client wants to speak to a real person?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The AI will either book them in, take a detailed message, or escalate to you in real-time — your choice. Nothing slips through.",
        },
      },
    ],
  };

  return (
    <>
      <Script
        id="org-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header ctaUrl={CTA_URL} />
      <main className="flex-1">
        <Hero ctaUrl={CTA_URL} />
        <LogoStrip />
        <Problem />
        <Features />
        <HowItWorks ctaUrl={CTA_URL} />
        <Testimonials />
        <Pricing ctaUrl={CTA_URL} />
        <FAQ />
        <CTA ctaUrl={CTA_URL} />
      </main>
      <Footer />
    </>
  );
}
