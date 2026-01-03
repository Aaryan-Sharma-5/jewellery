"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { Button } from "./ui/button";

const sampleProducts = [
  { id: "1", name: "Diamond Butterfly Charm", price: 18500, category: "Charms", image: "/images/Jewellery (1).jpeg" },
  { id: "2", name: "Ruby Heart Charm", price: 12800, category: "Charms", image: "/images/Jewellery (2).jpeg" },
  { id: "3", name: "Vintage Locket", price: 22300, category: "Necklaces", image: "/images/Jewellery (3).jpeg" },
  { id: "4", name: "Celestial Moon Charm", price: 16750, category: "Charms", image: "/images/Jewellery (4).jpeg" },
  { id: "5", name: "Gold Earring", price: 14200, category: "Earrings", image: "/images/Jewellery (5).jpeg" },
  { id: "6", name: "Gold Necklace", price: 19900, category: "Necklaces", image: "/images/Jewellery (6).jpeg" },
  { id: "7", name: "Pearl Pendant", price: 11500, category: "Pendants", image: "/images/Jewellery (7).jpeg" },
  { id: "8", name: "Diamond Ring", price: 25600, category: "Rings", image: "/images/Jewellery (9).jpeg" },
];

interface ProductGalleryProps {
  title?: string;
  description?: string;
  showLoadMore?: boolean;
}

export default function ProductGallery({
  title,
  description,
  showLoadMore = true,
}: ProductGalleryProps) {
  const [visibleProducts, setVisibleProducts] = useState(8);

  const loadMore = () => {
    setVisibleProducts((prev) => prev + 4);
  };

  return (
    <section className="bg-cream py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {(title || description) && (
          <div className="text-center mb-8 lg:mb-12">
            {title && (
              <h2 className="text-3xl lg:text-4xl font-serif text-charcoal mb-4">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {sampleProducts.slice(0, visibleProducts).map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Load More Button */}
        {showLoadMore && visibleProducts < sampleProducts.length && (
          <div className="text-center mt-12">
            <Button
              onClick={loadMore}
              variant="outline"
              className="px-8 py-3 rounded-full border-charcoal/30 hover:bg-charcoal hover:text-white transition-colors"
            >
              Load More
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
