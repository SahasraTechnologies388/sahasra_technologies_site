import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import AboutInstitute from "@/components/home/AboutInstitute";
import CoursesPreview from "@/components/home/CoursesPreview";
import CertificationSection from "@/components/home/CertificationSection";
import TestimonialsPreview from "@/components/home/TestimonialsPreview";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <AboutInstitute />
      <CoursesPreview />
      <CertificationSection />
      <TestimonialsPreview />
      <FAQSection />
      <CTASection />
    </>
  );
}
