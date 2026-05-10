import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Brain,
  Database,
  Users2,
  Rocket,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const pillars = [
  {
    icon: Brain,
    title: "AI-Driven System",
    color: "from-violet-600 to-purple-700",
    bgLight: "bg-violet-50",
    iconColor: "text-violet-600",
    description:
      "Our predictive AI organizes your business information and makes it actionable. Automate workflows, surface insights, and eliminate manual tasks across every department.",
    capabilities: [
      "Predictive demand & sales forecasting",
      "Automated invoice matching",
      "Intelligent chatbot for internal queries",
      "Anomaly detection & alerts",
    ],
  },
  {
    icon: Database,
    title: "Data Centric",
    color: "from-blue-600 to-cyan-700",
    bgLight: "bg-blue-50",
    iconColor: "text-blue-600",
    description:
      "Our hybrid in-memory computing engine integrates high-performance data from all resources — delivering precise analysis reports and supporting both transactional and analytical processing at high speed.",
    capabilities: [
      "Sub-second query responses",
      "Real-time consolidation across entities",
      "Unified data warehouse built-in",
      "Drill-down from dashboard to transaction",
    ],
  },
  {
    icon: Users2,
    title: "People Augmented",
    color: "from-emerald-600 to-teal-700",
    bgLight: "bg-emerald-50",
    iconColor: "text-emerald-600",
    description:
      "Unlike conventional ERP, Seyam empowers every team member with role-specific dashboards and industry-ready templates — making complex processes simple enough for any user.",
    capabilities: [
      "Role-based personalized dashboards",
      "Low-code workflow builder",
      "Mobile-first self-service portals",
      "In-app contextual guidance",
    ],
  },
  {
    icon: Rocket,
    title: "Enabling Agility",
    color: "from-orange-600 to-amber-700",
    bgLight: "bg-orange-50",
    iconColor: "text-orange-600",
    description:
      "Deploy in days, not months. Our thin-client architecture requires no large server investment. Scale modules as your business grows — across multiple locations and time zones.",
    capabilities: [
      "Rapid go-live in under 4 weeks",
      "Zero downtime during updates",
      "Multi-company & multi-currency",
      "Global compliance built-in",
    ],
  },
];

export default function AISection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-violet-100 text-violet-700 border-violet-200 px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 mr-1.5" />
            AI-Powered Platform
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            An Advanced AI-Enabled ERP{" "}
            <span className="text-gradient">for Every Business</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Seyam AI is built-in — not bolted on. It learns from your business
            data, automates repetitive tasks, and delivers insights that help
            you solve major industry challenges before they become problems.
          </p>
        </div>

        {/* Pillar cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-border overflow-hidden card-hover bg-white"
            >
              <div className={`h-1 bg-gradient-to-r ${p.color}`} />
              <div className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${p.bgLight} flex items-center justify-center flex-shrink-0`}>
                    <p.icon className={`h-7 w-7 ${p.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{p.title}</h3>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">{p.description}</p>
                <ul className="space-y-2.5">
                  {p.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className={`h-4 w-4 ${p.iconColor} mt-0.5 flex-shrink-0`} />
                      <span className="text-foreground">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* AI showcase banner */}
        <div className="mt-16 rounded-3xl overflow-hidden gradient-hero relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBoMXYxaC0xeiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvZz48L3N2Zz4=')] opacity-40" />
          <div className="relative p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-white space-y-4 lg:max-w-xl">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-yellow-400" />
                <span className="text-yellow-400 font-semibold text-sm uppercase tracking-wider">Seyam AI</span>
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold">
                Let AI do the heavy lifting while you focus on growth.
              </h3>
              <p className="text-white/75 text-lg">
                From automated reconciliations to predictive inventory replenishment — Seyam AI works 24/7 so your team doesn&apos;t have to.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-shrink-0">
              <a
                href="#contact"
                className={cn(buttonVariants({ size: "lg" }), "bg-white text-primary hover:bg-white/90 font-semibold px-8")}
              >
                See AI in Action <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#modules"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white/40 text-white hover:bg-white/10")}
              >
                Explore All Modules
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
