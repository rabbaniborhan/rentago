import { SecondHero } from "@/components/common/SecondHero";
import GallerySection from "@/components/home/ImaageGallery";
import RegisterSection from "@/components/home/RegistrationSection";

export default function Registration() {
  return (
    <div className=" ">
      <SecondHero />
      <RegisterSection />
      <GallerySection />
    </div>
  );
}
