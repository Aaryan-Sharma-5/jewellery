import Link from "next/link";
import Image from "next/image";
import ProductCard from "./ProductCard";

const collections = [
  { id: "1", name: "Gold Earring", price: 12000, category: "Earrings", image: "/images/Jewellery (1).jpeg" },
  { id: "2", name: "Diamond Ring", price: 15000, category: "Rings", image: "/images/diamond-ring.png" },
  { id: "3", name: "Gold Necklace", price: 18000, category: "Necklaces", image: "/images/Jewellery (3).jpeg" },
];

export default function CollectionsSection() {
  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-serif text-charcoal mb-4">
            Our Collections
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Discover our handpicked selection of premium jewelry
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {collections.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* See More Button */}
        <div className="text-center">
          <Link
            href="/products"
            className="inline-flex items-center px-8 py-3 bg-charcoal/80 hover:bg-charcoal text-white font-medium rounded-full transition-colors"
          >
            See More
          </Link>
        </div>
      </div>
    </section>
  );
}
