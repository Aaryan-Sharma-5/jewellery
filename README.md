# 💎 Lumière - Luxury Jewelry E-Commerce

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

A modern, high-performance luxury jewelry e-commerce website built with Next.js 15, featuring elegant design, optimized images, and seamless user experience.

## ✨ Features

- 🎨 **Luxury Design** - Elegant cream, gold, and charcoal color palette with Playfair Display typography
- 🖼️ **Optimized Images** - WebP/AVIF auto-conversion, lazy loading, and blur placeholders
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **High Performance** - Optimized for speed with Next.js 15 App Router and Turbopack
- 🛍️ **Product Catalog** - Browse collections with advanced filtering
- 📧 **Inquiry System** - Customer inquiry forms with server-side validation
- 🎯 **SEO Optimized** - Proper meta tags, semantic HTML, and sitemap

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components:** [Shadcn UI](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/))

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/jewellery.git
   cd jewellery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your actual credentials:
   - Supabase URL and API key
   - Resend API key

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
jewellery/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── collections/       # Collections page
│   ├── contact/           # Contact page
│   ├── products/          # Product listing & detail
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Homepage hero
│   ├── ProductCard.tsx   # Product card
│   └── ...
├── lib/                  # Utilities & server actions
│   ├── actions.ts        # Server actions
│   └── utils.ts          # Helper functions
└── public/               # Static assets
    └── images/           # Product images
```

## 🎨 Design System

| Element | Value |
|---------|-------|
| **Primary Color** | Gold (#C5A059) |
| **Background** | Cream (#FDFBF7) |
| **Text** | Deep Charcoal (#1A1A1A) |
| **Heading Font** | Playfair Display (Serif) |
| **Body Font** | Geist Sans |

## 📦 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🔧 Configuration

### Image Optimization

Images are automatically optimized to WebP/AVIF formats with:
- Lazy loading for better performance
- Blur placeholders for smooth loading
- Responsive sizes for different devices
- 30-day cache for faster subsequent loads

---

Made with ❤️ using Next.js and Tailwind CSS
