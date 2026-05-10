import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Brain,
  ShieldCheck,
  Layers,
  Smartphone,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Driven System",
    subtitle: "Intelligence at every layer",
    description:
      "Our built-in AI engine delivers predictive analytics, intelligent reporting, and automated workflows across every module — helping you stay ahead of business challenges.",
    points: [
      "Predictive demand forecasting",
      "Automated anomaly detection",
      "Natural language report generation",
    ],
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    icon: ShieldCheck,
    title: "Robust Security",
    subtitle: "Enterprise-grade protection",
    description:
      "Loaded with optimum security, our cloud ERP has a simplified landscape UI with Single Sign-On (SSO) ensuring seamless yet secure access across all business applications.",
    points: [
      "High-end data encryption",
      "Role-based access control",
      "Compliance & audit trails",
    ],
    color: "from-blue-500 to-cyan-600",
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: Layers,
    title: "Industry-Ready Templates",
    subtitle: "Pre-built for your sector",
    description:
      "Unlike one-size-fits-all ERP solutions, Seyam ERP has ready-made templates for different industries — each housing specific modules tailored to meet unique needs.",
    points: [
      "Minimal customization required",
      "Rapid deployment in days",
      "Flexible for complex requirements",
    ],
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: Smartphone,
    title: "Enabling Agility",
    subtitle: "Access from anywhere",
    description:
      "Enjoy lower hardware costs with our thin client architecture. The ERP system is mobile-ready, scalable, and accessible on any device, any time, from anywhere.",
    points: [
      "Mobile-first responsive design",
      "Scalable as you grow",
      "Multi-location support",
    ],
    color: "from-orange-500 to-amber-600",
    bg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
            Why Seyam Infotech
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            The Ultimate Cutting-Edge{" "}
            <span className="text-gradient">ERP Software</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Seyam Infotech&apos;s next-generation ERP is a distinguished enterprise
            resource planning platform that supports business builders to drive
            progress — powered by AI, secured by design.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((f, idx) => (
            <Card
              key={f.title}
              className={`card-hover border-border overflow-hidden ${idx % 2 === 0 ? "lg:mt-0" : "lg:mt-8"}`}
            >
              <CardContent className="p-0">
                <div className={`h-1.5 bg-gradient-to-r ${f.color}`} />
                <div className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center flex-shrink-0`}>
                      <f.icon className={`h-6 w-6 ${f.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{f.title}</h3>
                      <p className="text-sm text-muted-foreground">{f.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {f.description}
                  </p>
                  <ul className="space-y-2.5">
                    {f.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-sm">
                        <CheckCircle2 className={`h-4 w-4 ${f.iconColor} flex-shrink-0`} />
                        <span className="text-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-muted rounded-2xl p-6">
            <div className="text-left">
              <p className="font-semibold text-foreground">Ready to transform your business?</p>
              <p className="text-sm text-muted-foreground">Join 500+ enterprises already using Seyam ERP</p>
            </div>
            <a
              href="#contact"
              className={cn(buttonVariants(), "gradient-cta border-0 text-white whitespace-nowrap")}
            >
              Schedule a Demo <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
