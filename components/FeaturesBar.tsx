import { Truck, Gem, Package, Award } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
  },
  {
    icon: Gem,
    title: "Exclusive Design",
  },
  {
    icon: Package,
    title: "Good Packaging",
  },
  {
    icon: Award,
    title: "Highest Quality",
  },
];

export default function FeaturesBar() {
  return (
    <section className="bg-cream py-8 lg:py-12 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="w-14 h-14 rounded-full bg-cream-dark flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-sm font-medium text-charcoal">{feature.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
