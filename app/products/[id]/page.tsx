import Header from "@/components/Header";
import ProductDetail from "@/components/ProductDetail";
import ProductGallery from "@/components/ProductGallery";
import Footer from "@/components/Footer";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  // In a real app, you would fetch the product data here
  const product = {
    id,
    name: "Diamond Rings",
    price: 124999,
    originalPrice: 149999,
    description: "Exquisite diamond ring crafted with precision and elegance. This stunning piece features a brilliant-cut diamond set in 18K white gold, designed to capture light from every angle. The timeless design makes it perfect for engagements, anniversaries, or as a treasured addition to your jewelry collection. Each diamond is carefully selected for its exceptional clarity and brilliance.",
    reviews: 128,
    rating: 4.9,
    images: ["/ring1.jpg", "/ring2.jpg", "/ring3.jpg", "/ring4.jpg"],
    category: "Rings",
  };

  return (
    <main className="min-h-screen">
      <Header />
      <ProductDetail product={product} />
      
      {/* You May Also Like Section */}
      <ProductGallery 
        title="You May Also Like" 
        showLoadMore={false}
      />
      
      <Footer />
    </main>
  );
}
