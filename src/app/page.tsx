import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ServicesSection from "@/components/services-section";
import ProductsSection from "@/components/products-section";
import WhyChooseUsSection from "@/components/why-choose-us-section";
import MediaGallerySection from "@/components/media-gallery-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <MediaGallerySection />
      <ContactSection />
    </div>
  );
}
