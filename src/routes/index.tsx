import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PainPointsSection from "@/components/PainPointsSection";
import SolutionSection from "@/components/SolutionSection";
import FeaturesSection from "@/components/FeaturesSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogsSection from "@/components/BlogsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "icon", href: "/bakery.png" },
      { rel: "apple-touch-icon", href: "/bakery.png" },
    ],
    meta: [
      { title: "BakeryPro" },
      { name: "description", content: "A modern bakery management system designed to simplify operations for bakeries and pastry shops. By Clickmasters." },
      { property: "og:title", content: "BakeryPro — Bakery Management System" },
      { property: "og:description", content: "Simplify your bakery operations with our modern management system." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PainPointsSection />
      <SolutionSection />
      <FeaturesSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <BlogsSection />
      <ContactSection />
      <Footer />
    </>
  );
}
