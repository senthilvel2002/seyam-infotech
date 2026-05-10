import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MousePointerClick,
  TrendingUp,
  DollarSign,
  Users,
  Package,
  Lock,
  BarChart3,
  Calendar,
  Award,
  Star,
} from "lucide-react";

const benefits = [
  {
    icon: MousePointerClick,
    title: "Ease of Use",
    desc: "Simplified landscape UI designed for every user — technical or not. Navigate complex processes effortlessly.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    desc: "Scale your ERP modules as your operations expand. From startup to enterprise — Seyam grows with you.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: DollarSign,
    title: "Financial Management",
    desc: "Monitor and review all financial data — transactions, expenditures, budgets, and forecasts in real time.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Users,
    title: "CRM Integration",
    desc: "Manage all customer and sales data in one unified platform. Nurture leads and close deals faster.",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: Package,
    title: "Supply Chain Management",
    desc: "Track demand, supply, production status, logistics, and distribution — end to end visibility.",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    desc: "24/7 monitoring and security across all modules. Role-based access control and full audit trails.",
    color: "bg-red-50 text-red-600",
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    desc: "Advanced BI engine with predictive analytics. Transform raw data into actionable insights instantly.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: Calendar,
    title: "Advanced Planning",
    desc: "Material requirement planning and production scheduling. Optimize resources before issues arise.",
    color: "bg-pink-50 text-pink-600",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
            Key Benefits
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Unlock Your Business{" "}
            <span className="text-gradient">Potential</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Eight powerful reasons why 500+ businesses choose Seyam Infotech ERP
            to run their operations.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <Card
              key={b.title}
              className="card-hover border-border bg-white group cursor-default"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-xl ${b.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <b.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-foreground mb-2 text-lg">{b.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Award badge */}
        <div className="mt-16 flex justify-center">
          <div className="flex items-center gap-6 bg-white rounded-2xl border border-border px-8 py-6 shadow-sm">
            <div className="w-16 h-16 rounded-full gradient-cta flex items-center justify-center flex-shrink-0">
              <Award className="h-7 w-7 text-white" />
            </div>
            <div>
              <p className="font-bold text-foreground text-lg">Best ERP Software Award Winner</p>
              <p className="text-muted-foreground text-sm">Recognized for excellence in enterprise software innovation</p>
              <div className="flex items-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                ))}
                <span className="text-sm text-muted-foreground ml-1">4.8/5 · 500+ Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
