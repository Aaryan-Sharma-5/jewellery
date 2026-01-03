import Header from "@/components/Header";
import ProductGallery from "@/components/ProductGallery";
import Footer from "@/components/Footer";

export default function CollectionsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Page Header */}
      <section className="bg-cream py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-serif text-charcoal mb-4">
            Our Collections
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collections of handcrafted luxury jewelry, 
            each piece designed to tell a unique story.
          </p>
        </div>
      </section>

      <ProductGallery 
        title="" 
        showLoadMore={true}
      />
      
      <Footer />
    </main>
  );
}
