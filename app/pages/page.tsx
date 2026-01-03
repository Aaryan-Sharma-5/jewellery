import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const pages = [
  { name: "Home", href: "/", description: "Welcome to Lumière" },
  { name: "Collections", href: "/collections", description: "Browse our jewelry collections" },
  { name: "Products", href: "/products", description: "Shop all products" },
  { name: "About Us", href: "/about", description: "Our story and values" },
  { name: "Contact", href: "/contact", description: "Get in touch with us" },
];

export default function PagesDirectory() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="bg-cream py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif text-charcoal mb-8 text-center">
            Site Pages
          </h1>
          
          <div className="space-y-4">
            {pages.map((page) => (
              <Link
                key={page.name}
                href={page.href}
                className="block bg-white rounded-xl p-6 hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-serif text-charcoal group-hover:text-gold transition-colors">
                      {page.name}
                    </h2>
                    <p className="text-muted-foreground text-sm mt-1">{page.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
