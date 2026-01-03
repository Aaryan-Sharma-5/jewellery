"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gold min-h-[600px] lg:min-h-[700px] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6 lg:space-y-8 relative z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif italic leading-tight">
              Our Luxury
              <br />
              Collections
            </h1>
            
            <p className="text-white/90 text-lg max-w-md">
              Discover exquisite handcrafted jewelry that embodies elegance and 
              sophistication, designed for those who appreciate the finest things in life.
            </p>
            
            <Link
              href="/collections"
              className="inline-flex items-center px-8 py-4 bg-gold-light hover:bg-gold-hover text-white font-medium rounded-full transition-all hover:shadow-lg"
            >
              Let&apos;s Get Started
            </Link>
            
            {/* Happy Clients Badge */}
            <div className="flex items-center space-x-3 bg-charcoal/30 backdrop-blur-sm rounded-lg px-4 py-3 w-fit">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-cream-dark border-2 border-white/50 flex items-center justify-center text-xs font-medium text-charcoal"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span className="text-sm text-white font-medium">230K Happy Clients</span>
            </div>
          </div>

          {/* Right Content - Images */}
          <div className="relative h-[400px] lg:h-[500px]">
            {/* Main Image */}
            <div className="absolute top-0 right-0 w-[80%] h-[85%] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero-model.png"
                alt="Elegant woman wearing luxury jewelry"
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Featured Collection Card */}
            <div className="absolute bottom-4 left-0 bg-white rounded-xl p-4 shadow-xl max-w-[200px] z-10">
              <div className="w-full h-24 bg-cream rounded-lg mb-3 overflow-hidden relative">
                <Image
                  src="/images/Jewellery (1).jpeg"
                  alt="Featured rings"
                  fill
                  sizes="180px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="font-medium text-charcoal text-sm mb-1">Featured Collection</h3>
              <Link 
                href="/collections"
                className="flex items-center text-gold text-sm font-medium hover:underline"
              >
                Read More <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
