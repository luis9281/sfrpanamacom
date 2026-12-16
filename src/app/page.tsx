import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuickAccess from "@/components/QuickAccess";
import ClientsStrip from "@/components/ClientsStrip";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import TermsSection from "@/components/TermsSection";
import AISolutions from "@/components/AISolutions";
import WhyUs from "@/components/WhyUs";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollEffects from "@/components/ScrollEffects";
import { FaqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <QuickAccess />
        <ClientsStrip />
        <Stats />
        <div aria-hidden="true" className="h-[2px] bg-brand-green" />
        <Services />
        <TermsSection />
        <AISolutions />
        <WhyUs />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollEffects />
      <FaqJsonLd />
    </>
  );
}
