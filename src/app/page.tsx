import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import CoursesPreview from "@/components/home/CoursesPreview";
import CertificationSection from "@/components/home/CertificationSection";
import HowItWorks from "@/components/home/HowItWorks";
import TestimonialsPreview from "@/components/home/TestimonialsPreview";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <CoursesPreview />
      <CertificationSection />
      <HowItWorks />
      <TestimonialsPreview />
      <CTASection />
    </>
  );
}
