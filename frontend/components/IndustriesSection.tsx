import { Badge } from "@/components/ui/badge";
import {
  Truck,
  Factory,
  ShoppingCart,
  GraduationCap,
  Building2,
  Wrench,
  Utensils,
  Hotel,
  Leaf,
  Zap,
  Heart,
  Car,
} from "lucide-react";

const industries = [
  { name: "Distribution & Wholesale", icon: Truck, desc: "Streamline supply chain and inventory control" },
  { name: "Manufacturing", icon: Factory, desc: "Manage formulas, quality, and batch production" },
  { name: "Retail & POS", icon: ShoppingCart, desc: "Optimize sales and inventory tracking" },
  { name: "Education", icon: GraduationCap, desc: "Manage admissions, attendance & exams" },
  { name: "Construction", icon: Building2, desc: "Track projects, materials and subcontractors" },
  { name: "Field Services", icon: Wrench, desc: "Automate work orders and scheduling" },
  { name: "Food & Beverage", icon: Utensils, desc: "Recipe management and kitchen operations" },
  { name: "Hotels & Hospitality", icon: Hotel, desc: "Bookings, billing and guest management" },
  { name: "Agriculture", icon: Leaf, desc: "Farm management and produce tracking" },
  { name: "Energy & Utilities", icon: Zap, desc: "Monitor assets, usage and delivery" },
  { name: "Healthcare", icon: Heart, desc: "Patient records and billing compliance" },
  { name: "Automotive", icon: Car, desc: "Dealership, workshop and fleet management" },
];

export default function IndustriesSection() {
  return (
    <section className="py-24 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
            Industries We Serve
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Built for <span className="text-gradient">Every Industry</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Industry-specific templates with pre-configured modules, workflows, and reports — deploy in days, not months.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {industries.map((ind) => (
            <div
              key={ind.name}
              className="group bg-white rounded-2xl border border-border p-6 card-hover cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <ind.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {ind.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
