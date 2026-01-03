import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Star, Gem, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gold py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif mb-4">
            About Lumière
          </h1>
          <p className="text-white/90 max-w-2xl mx-auto text-lg">
            Crafting timeless elegance since 1985
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/atelier.png"
                alt="Lumière Atelier"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-serif text-charcoal">
                Our Story
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 1985, Lumière began as a small family atelier in the heart of 
                Mumbai. Our founder, inspired by the rich heritage of Indian craftsmanship, 
                set out to create jewelry that would stand the test of time.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we continue that legacy with a team of master artisans who bring 
                decades of experience to every piece they create. Each design is a 
                celebration of artistry, featuring the finest materials and meticulous 
                attention to detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="bg-cream-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="text-3xl lg:text-4xl font-serif text-charcoal">
                Our Heritage
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our roots run deep in the tradition of Indian jewelry making. For generations, 
                our artisans have passed down their knowledge, refining techniques that have 
                been perfected over centuries.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We blend this rich heritage with modern design sensibilities, creating pieces 
                that honor the past while embracing the future.
              </p>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] order-1 lg:order-2">
              <Image
                src="/images/heritage.png"
                alt="Lumière Heritage"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-serif text-charcoal mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Behind every Lumière piece is a team of dedicated artisans and designers
            </p>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden aspect-[21/9]">
            <Image
              src="/images/team.png"
              alt="Lumière Team"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-cream-dark py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-serif text-charcoal text-center mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Craftsmanship",
                description: "Every piece is handcrafted by master artisans with decades of experience.",
                icon: Star,
              },
              {
                title: "Quality",
                description: "We use only the finest materials, ethically sourced from around the world.",
                icon: Gem,
              },
              {
                title: "Heritage",
                description: "Our designs honor traditional techniques while embracing contemporary aesthetics.",
                icon: Heart,
              },
            ].map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-serif text-charcoal mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
