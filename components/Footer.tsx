"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Instagram, Facebook, Twitter, ArrowRight } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const footerLinks = {
  menu: {
    title: "Menu",
    links: [
      { name: "New Arrivals", href: "/products?filter=new" },
      { name: "Rings", href: "/products?category=rings" },
      { name: "Necklaces", href: "/products?category=necklaces" },
      { name: "Earrings", href: "/products?category=earrings" },
      { name: "Bracelets", href: "/products?category=bracelets" },
      { name: "Charms", href: "/products?category=charms" },
    ],
  },
  customerService: {
    title: "Customer Service",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "Size Guide", href: "/size-guide" },
      { name: "Care Instructions", href: "/care" },
      { name: "Returns & Exchanges", href: "/returns" },
      { name: "Shipping Info", href: "/shipping" },
    ],
  },
  services: {
    title: "Services",
    links: [
      { name: "Custom Design", href: "/custom" },
      { name: "Engraving", href: "/engraving" },
      { name: "Repair", href: "/repair" },
      { name: "Appraisal", href: "/appraisal" },
      { name: "Gift Cards", href: "/gift-cards" },
    ],
  },
  brandInfo: {
    title: "Brand Information",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Our Story", href: "/story" },
      { name: "Sustainability", href: "/sustainability" },
      { name: "Press", href: "/press" },
      { name: "Careers", href: "/careers" },
    ],
  },
};

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
  { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
  { name: "Pinterest", icon: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
    </svg>
  ), href: "https://pinterest.com" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  return (
    <footer className="bg-cream">
      {/* Newsletter Section */}
      <div className="bg-cream py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Content */}
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-serif text-charcoal">
                Get The Latest
              </h2>
              <p className="text-muted-foreground max-w-md">
                Be the first to discover our newest collections, exclusive
                offers, and jewelry insights delivered to your inbox.
              </p>
              
              {/* Email Form */}
              <form onSubmit={handleNewsletterSubmit} className="flex max-w-md">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-l-full rounded-r-none border-r-0 bg-white"
                  required
                />
                <Button
                  type="submit"
                  className="rounded-l-none rounded-r-full bg-gold hover:bg-gold-hover px-6"
                >
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </form>
            </div>

            {/* Right - Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/hero-model.png"
                alt="Elegant woman wearing jewelry"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="bg-cream-dark py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <h3 className="font-serif text-charcoal font-medium mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-gold transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-gold transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Lumière. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
