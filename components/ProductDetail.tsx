"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star, ShoppingCart, CreditCard } from "lucide-react";
import { Button } from "./ui/button";
import InquiryModal from "./InquiryModal";

interface ProductDetailProps {
  product?: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
    reviews: number;
    rating: number;
    images: string[];
    category: string;
  };
}

const defaultProduct = {
  id: "1",
  name: "Diamond Rings",
  price: 124999,
  originalPrice: 149999,
  description: "Exquisite diamond ring crafted with precision and elegance. This stunning piece features a brilliant-cut diamond set in 18K white gold, designed to capture light from every angle. The timeless design makes it perfect for engagements, anniversaries, or as a treasured addition to your jewelry collection. Each diamond is carefully selected for its exceptional clarity and brilliance.",
  reviews: 128,
  rating: 4.9,
  images: [
    "/images/Jewellery (8).jpeg",
    "/images/Jewellery (1).jpeg",
    "/images/Jewellery (2).jpeg",
    "/images/Jewellery (3).jpeg"
  ],
  category: "Rings",
};

export default function ProductDetail({ product = defaultProduct }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <>
      <section className="bg-cream py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-2 text-sm mb-8">
            <Link href="/" className="text-muted-foreground hover:text-gold">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <Link href="/products" className="text-muted-foreground hover:text-gold">
              Products
            </Link>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-charcoal font-medium">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square rounded-2xl overflow-hidden relative bg-cream-dark">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-xl overflow-hidden relative border-2 transition-all ${
                      selectedImage === index
                        ? "border-gold shadow-md"
                        : "border-transparent hover:border-gold/50"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-6">
              {/* Title */}
              <h1 className="text-3xl lg:text-4xl font-serif text-charcoal">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-gold text-gold"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.reviews} Reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4">
                <span className="text-2xl font-semibold text-gold">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={() => setIsInquiryOpen(true)}
                  className="flex-1 bg-gold hover:bg-gold-hover text-white py-6 text-lg rounded-xl"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  onClick={() => setIsInquiryOpen(true)}
                  className="flex-1 bg-charcoal/80 hover:bg-charcoal text-white py-6 text-lg rounded-xl"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Buy Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        productName={product.name}
      />
    </>
  );
}
