"use client";

import Link from "next/link";
import Image from "next/image";
import { Circle, Gem, Sparkles, Play } from "lucide-react";

const categories = [
  { name: "Ring", icon: Circle, href: "/products?category=rings" },
  { name: "Necklace", icon: Gem, href: "/products?category=necklaces" },
  { name: "Charms", icon: Sparkles, href: "/products?category=charms" },
];

export default function CategorySelector() {
  return (
    <section className="bg-cream-dark py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Video/Image Showcase Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main Large Image */}
              <div className="col-span-2 relative rounded-2xl overflow-hidden aspect-[16/9]">
                <Image
                  src="/images/jewelry-showcase.png"
                  alt="Luxury jewelry collection"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-16 h-16 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-all hover:scale-105">
                    <Play className="w-6 h-6 text-charcoal ml-1" />
                  </button>
                </div>
              </div>
              
              {/* Smaller Images */}
              <div className="relative rounded-xl overflow-hidden aspect-square">
                <Image
                  src="/images/Jewellery (5).jpeg"
                  alt="Gold jewelry piece"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-all hover:scale-105">
                    <Play className="w-4 h-4 text-charcoal ml-0.5" />
                  </button>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-square">
                <Image
                  src="/images/Jewellery (6).jpeg"
                  alt="Diamond jewelry piece"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-all hover:scale-105">
                    <Play className="w-4 h-4 text-charcoal ml-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="text-center lg:text-left space-y-8">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif italic text-charcoal">
              Choose The Golden Type!
            </h2>
            
            {/* Category Icons */}
            <div className="flex justify-center lg:justify-start space-x-8">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="flex flex-col items-center space-y-3 group"
                >
                  <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center group-hover:shadow-lg group-hover:scale-105 transition-all">
                    <category.icon className="w-6 h-6 text-charcoal group-hover:text-gold transition-colors" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm font-medium text-charcoal group-hover:text-gold transition-colors">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
