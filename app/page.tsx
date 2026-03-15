import Image from "next/image";
import HeroSection from "./_components/sections/HeroSection";
import ProductsSection from "./_components/sections/ProductsSection";
import ReviewsSection from "./_components/sections/ReviewsSection";
import Footer from "./_components/sections/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProductsSection />
      <ReviewsSection />
      <Footer />
    </main>
  );
}
