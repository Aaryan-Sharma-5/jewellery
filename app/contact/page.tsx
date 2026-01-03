import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gold py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif mb-4">
            Contact Us
          </h1>
          <p className="text-white/90 max-w-2xl mx-auto">
            We&apos;d love to hear from you
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-serif text-charcoal mb-4">Visit Our Store</h3>
                <p className="text-muted-foreground">
                  123 Luxury Lane<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-serif text-charcoal mb-4">Contact Information</h3>
                <p className="text-muted-foreground">
                  Phone: +91 22 1234 5678<br />
                  Email: hello@lumiere.com
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-serif text-charcoal mb-4">Store Hours</h3>
                <p className="text-muted-foreground">
                  Monday - Saturday: 10:00 AM - 8:00 PM<br />
                  Sunday: 11:00 AM - 6:00 PM
                </p>
              </div>
            </div>

            {/* Contact Form Placeholder */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl font-serif text-charcoal mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold resize-none" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="w-full bg-gold hover:bg-gold-hover text-white py-3 rounded-lg font-medium transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
