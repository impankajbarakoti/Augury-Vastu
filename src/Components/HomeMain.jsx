import React from "react";
import HeroSection from "./HeroSection";
import OrbitingMoonComponent from "./OrbitingMoonComponent";
import ZodiacGrid from "./ZodiacGrid";
import ServicesSlider from "./ServicesSlider";
import CounterSection from "./CounterSection";
import TestimonialSection from "./TestimonialSection";
import BookSection from "./BookSection";

const HomeMain = () => {
  return (
    <div>
      <HeroSection />
      <OrbitingMoonComponent />
      <ZodiacGrid />
      <ServicesSlider />
      <CounterSection />
      <TestimonialSection />
      <BookSection/>
    </div>
  );
};

export default HomeMain;
