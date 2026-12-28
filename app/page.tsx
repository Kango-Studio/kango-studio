import { pageMetadata, organization } from "@/app/lib/seo";
import ComparisonSection from "./components/ComparisonSection";
import ExpertiseKango from "./components/ExpertiseKango";
import Hero from "./components/Hero";
import OurDifferentials from "./components/OurDifferentials";
import ServicesSection from "./components/ServicesSection";
import TeamSection from "./components/TeamSection";
import TechCarousel from "./components/TechCarousel";
import TestimonialSlider from "./components/TestimonialsSlider";
import ScrollToTop from "./components/ui/ScrollToTop";

export const metadata = pageMetadata(
  "/",
  "Design e desenvolvimento de produtos digitais",
  "Desenvolvemos sites, sistemas, plataformas SaaS e aplicativos sob medida. Design, tecnologia e desenvolvimento white label para empresas e agências.",
);

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Hero />
      <ServicesSection />
      <TechCarousel />
      <OurDifferentials />
      <TeamSection />
      <ComparisonSection />
      <TestimonialSlider />
      <ExpertiseKango />
      <ScrollToTop />
    </>
  );
}
