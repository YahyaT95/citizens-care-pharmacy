import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import HoursCard from "@/components/sections/HoursCard";
import StaffPreview from "@/components/sections/StaffPreview";
import FaqSection from "@/components/sections/FaqSection";
import CommunityBanner from "@/components/sections/CommunityBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <StaffPreview />
      <CommunityBanner />
      <HoursCard />
      <FaqSection />
    </>
  );
}
