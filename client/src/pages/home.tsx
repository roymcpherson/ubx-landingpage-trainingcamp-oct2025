import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import VideoSection from "@/components/VideoSection";
import WhatIsUBX from "@/components/WhatIsUBX";
import TrainingCampOverview from "@/components/TrainingCampOverview";
import ThreePillars from "@/components/ThreePillars";
import TrainingPhases from "@/components/TrainingPhases";
import WeeklyFocus from "@/components/WeeklyFocus";
import BenchmarkExercises from "@/components/BenchmarkExercises";
import ProgressTracking from "@/components/ProgressTracking";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PrizeSection from "@/components/PrizeSection";
import MyZoneSection from "@/components/MyZoneSection";
import FightNightSection from "@/components/FightNightSection";
import CalendlyBooking from "@/components/CalendlyBooking";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <VideoSection />
      <WhatIsUBX />
      <TrainingCampOverview />
      <ThreePillars />
      <TrainingPhases />
      <WeeklyFocus />
      <BenchmarkExercises />
      <ProgressTracking />
      <MyZoneSection />
      <PricingSection />
      <TestimonialsSection />
      <PrizeSection />
      <FightNightSection />
      <CalendlyBooking />
      <LocationSection />
      <Footer />
    </div>
  );
}
