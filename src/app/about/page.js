import { SecondHero } from "@/components/common/SecondHero";
import AboutSection from "@/components/home/About";
import BlogSection from "@/components/home/BlogSection";
import BookingSection from "@/components/home/Booking";
import CarSelectionSlider from "@/components/home/CarSection";
import GallerySection from "@/components/home/ImaageGallery";
import InterestedRentingSection from "@/components/home/Intersting";
import ServiceSection from "@/components/home/Service";

export default function About() {
  return (
    <div className=" ">
      <SecondHero />
      <AboutSection />
      <ServiceSection />
      <BookingSection />
      <CarSelectionSlider />
      <InterestedRentingSection />
      <BlogSection />
      <GallerySection />
    </div>
  );
}
