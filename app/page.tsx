import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturesBar from "@/components/FeaturesBar";
import Craftsmanship from "@/components/Craftsmanship";
import CollectionsSection from "@/components/CollectionsSection";
import CategorySelector from "@/components/CategorySelector";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturesBar />
      <Craftsmanship />
      <CollectionsSection />
      <CategorySelector />
      <Footer />
    </main>
  );
}
