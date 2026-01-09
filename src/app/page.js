import AboutSection from "@/components/home/About";
import BlogSection from "@/components/home/BlogSection";
import BookingSection from "@/components/home/Booking";
import CarSelectionSlider from "@/components/home/CarSection";
import CarTypeCarousel from "@/components/home/CarType";
import { FAQSection } from "@/components/home/FAQ";
import HeroSection from "@/components/home/Hero";
import GallerySection from "@/components/home/ImaageGallery";
import PricingSection from "@/components/home/Pricing";
import RentalProcess from "@/components/home/RentalProcess";
import RentStatsSection from "@/components/home/RentStar";
import ServiceSection from "@/components/home/Service";
import TestimonialSlider from "@/components/home/Testimoinals";
import InterestedRentingSection from "./../components/home/Intersting";

export default function Home() {
  return (
    <div className=" ">
      <HeroSection />
      <ServiceSection />
      <AboutSection />
      <RentalProcess />
      <BookingSection />
      <RentStatsSection />
      <CarSelectionSlider />
      <PricingSection />
      <TestimonialSlider />
      <CarTypeCarousel />
      <FAQSection />
      <InterestedRentingSection />
      <BlogSection />
      <GallerySection />
    </div>
  );
}
