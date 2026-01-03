import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import ProductGallery from "@/components/ProductGallery";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Breadcrumbs */}
      <div className="bg-cream py-4 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-gold">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <Link href="/products" className="text-muted-foreground hover:text-gold">
              Jewelry
            </Link>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-charcoal font-medium">Charms</span>
          </nav>
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-cream py-12 text-center relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Decorative elements */}
          <div className="absolute left-[10%] top-8 w-12 h-12 opacity-30">
            <div className="w-full h-full bg-gradient-to-br from-gold/30 to-amber-200 rounded-full blur-sm"></div>
          </div>
          <div className="absolute right-[15%] top-12 w-16 h-16 opacity-20">
            <div className="w-full h-full bg-gradient-to-br from-gold/40 to-amber-300 rounded-full blur-md"></div>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-serif text-charcoal mb-4">
            Charms
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our exquisite collection of handcrafted charms, each piece
            meticulously designed to tell your unique story with timeless elegance and
            exceptional artistry.
          </p>
        </div>
      </section>

      <FilterBar />
      
      <ProductGallery showLoadMore={true} />
      
      <Footer />
    </main>
  );
}
