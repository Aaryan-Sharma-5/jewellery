import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  category?: string;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  category,
}: ProductCardProps) {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Link href={`/products/${id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        {/* Image Container */}
        <div className="aspect-square relative overflow-hidden bg-cream-dark">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAQMDBAMBAAAAAAAAAAAAAQIDBAUGEQASITEHE0Ey/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQADAAMAAAAAAAAAAAAAAAAAAQIDERL/2gAMAwEAAhEDEEA/ANEpFnUeRRqfIkUqnvPPRWnHHHIrSlalJBJJUrJJJ5JySSckkkknRRQlVmxq9D//2Q=="
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center text-charcoal/30">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-charcoal/10 flex items-center justify-center">
                  <span className="text-2xl">💍</span>
                </div>
                <p className="text-xs">Product Image</p>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {category && (
            <p className="text-xs text-muted-foreground mb-1">{category}</p>
          )}
          <h3 className="font-serif text-charcoal text-lg mb-2 group-hover:text-gold transition-colors">
            {name}
          </h3>
          <div className="flex items-center space-x-2">
            <span className="text-gold font-medium">{formatPrice(price)}</span>
            {originalPrice && (
              <span className="text-muted-foreground text-sm line-through">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
