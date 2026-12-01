import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import HeroSection from "@/components/HeroSection";
import PricingSection from "@/components/PricingSection";
import ProcessSection from "@/components/ProcessSection";
import ReviewsSection from "@/components/ReviewsSection";
import ScenesSection from "@/components/ScenesSection";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StorySection from "@/components/StorySection";
import WorkSection from "@/components/WorkSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <StorySection />
        <WorkSection />
        <ProcessSection />
        <ScenesSection />
        <ReviewsSection />
        <PricingSection />
        <AboutSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
