import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export default function Craftsmanship() {
  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/craftsman.png"
                alt="Master craftsman working on jewelry"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                loading="lazy"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAQMDBAMBAAAAAAAAAAAAAQIDBAUGEQASITEHE0Fy/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQADAAMAAAAAAAAAAAAAAAAAAQIDERL/2gAMAwEAAhEDEEA/ANEpFnUeRRqfIkUqnvPPRWnHHHIrSlalJBJJUrJJJ5JySSckkkknRRQlVmxq9D//2Q=="
              />
            </div>

            {/* Rating Badge */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg px-4 py-3">
              <div className="flex items-center space-x-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
                <span className="ml-2 font-semibold text-charcoal">4.9/5</span>
              </div>
              <p className="text-xs text-muted-foreground">Customer Rating</p>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif text-charcoal leading-tight">
              The Art Of Radiant
              <br />
              Refinement
            </h2>
            
            <p className="text-muted-foreground leading-relaxed max-w-lg">
              Each piece in our collection is meticulously crafted by master artisans
              who have perfected their craft over generations. We believe that true
              luxury lies in the details, from the selection of the finest materials to the
              precision of every cut and polish.
            </p>
            
            <Link
              href="/about"
              className="inline-flex items-center px-8 py-4 bg-charcoal hover:bg-charcoal-light text-white font-medium rounded-full transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
