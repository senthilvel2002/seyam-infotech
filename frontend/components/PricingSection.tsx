"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  X,
  ArrowRight,
  Zap,
  Building2,
  Crown,
  HelpCircle,
} from "lucide-react";

/* ─── Plan Data ───────────────────────────────────── */
const plans = [
  {
    key: "starter",
    icon: Zap,
    name: "Starter",
    tagline: "For small businesses getting started",
    monthlyPrice: 49,
    yearlyPrice: 39,
    unit: "per user / month",
    minUsers: "Up to 10 users",
    color: "border-border",
    headerBg: "bg-muted/50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    ctaClass: buttonVariants({ variant: "outline" }),
    cta: "Start Free Trial",
    popular: false,
    modules: [
      "Financial Accounting",
      "Inventory Management",
      "Basic Reporting",
      "Purchase Orders",
      "Sales Management",
      "Email Support",
    ],
    unavailable: [
      "CRM Module",
      "HCM & Payroll",
      "Manufacturing MRP",
      "AI Analytics",
      "Custom Workflows",
      "Dedicated Account Manager",
    ],
  },
  {
    key: "professional",
    icon: Building2,
    name: "Professional",
    tagline: "For growing mid-size businesses",
    monthlyPrice: 99,
    yearlyPrice: 79,
    unit: "per user / month",
    minUsers: "Up to 50 users",
    color: "border-primary shadow-xl shadow-primary/10",
    headerBg: "gradient-cta",
    iconBg: "bg-white/20",
    iconColor: "text-white",
    ctaClass: cn(buttonVariants(), "gradient-cta border-0 text-white"),
    cta: "Get Started",
    popular: true,
    modules: [
      "All Starter features",
      "CRM Module",
      "HCM & Payroll",
      "Supply Chain Management",
      "Warehouse Management",
      "Project Costing",
      "Business Intelligence",
      "WhatsApp Integration",
      "Priority Support (24/5)",
    ],
    unavailable: [
      "Manufacturing MRP",
      "AI Predictive Analytics",
      "Dedicated Account Manager",
    ],
  },
  {
    key: "enterprise",
    icon: Crown,
    name: "Enterprise",
    tagline: "Full suite for large organizations",
    monthlyPrice: null,
    yearlyPrice: null,
    unit: "custom pricing",
    minUsers: "Unlimited users",
    color: "border-border",
    headerBg: "bg-muted/50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    ctaClass: cn(buttonVariants({ variant: "outline" })),
    cta: "Contact Sales",
    popular: false,
    modules: [
      "All Professional features",
      "Manufacturing MRP",
      "AI Predictive Analytics",
      "Quality Control Module",
      "Fixed Assets Management",
      "Multi-company & Multi-currency",
      "Custom Workflow Builder",
      "On-premise or Private Cloud",
      "Dedicated Account Manager",
      "24/7 Priority Support",
      "Custom SLA Agreement",
      "Free Implementation Support",
    ],
    unavailable: [],
  },
];

/* ─── Comparison rows ─────────────────────────────── */
const compareRows: { feature: string; starter: boolean | string; professional: boolean | string; enterprise: boolean | string }[] = [
  { feature: "Financial Accounting", starter: true, professional: true, enterprise: true },
  { feature: "Inventory Management", starter: true, professional: true, enterprise: true },
  { feature: "Sales & Purchase Orders", starter: true, professional: true, enterprise: true },
  { feature: "CRM Module", starter: false, professional: true, enterprise: true },
  { feature: "HCM & Payroll", starter: false, professional: true, enterprise: true },
  { feature: "Supply Chain Management", starter: false, professional: true, enterprise: true },
  { feature: "Warehouse Management", starter: false, professional: true, enterprise: true },
  { feature: "Business Intelligence", starter: false, professional: true, enterprise: true },
  { feature: "Manufacturing MRP", starter: false, professional: false, enterprise: true },
  { feature: "AI Predictive Analytics", starter: false, professional: false, enterprise: true },
  { feature: "Multi-company / Multi-currency", starter: false, professional: false, enterprise: true },
  { feature: "Custom Workflow Builder", starter: false, professional: false, enterprise: true },
  { feature: "Users", starter: "Up to 10", professional: "Up to 50", enterprise: "Unlimited" },
  { feature: "Data Storage", starter: "10 GB", professional: "100 GB", enterprise: "Unlimited" },
  { feature: "Support", starter: "Email", professional: "Priority 24/5", enterprise: "Dedicated 24/7" },
];

function CompareCell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm text-foreground font-medium">{value}</span>;
  }
  return value
    ? <CheckCircle2 className="h-4 w-4 text-primary mx-auto" />
    : <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />;
}

/* ─── Component ───────────────────────────────────── */
export default function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  return (
    <section id="pricing" className="py-24 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
            Pricing
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Simple, Transparent{" "}
            <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            No hidden fees. No long-term lock-in. Start free, scale as you grow.
            All plans include a 30-day free trial.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={cn("text-sm font-medium", !yearly ? "text-foreground" : "text-muted-foreground")}>
              Monthly
            </span>
            <button
              onClick={() => setYearly(!yearly)}
              className={cn(
                "relative w-12 h-6 rounded-full transition-colors duration-300",
                yearly ? "bg-primary" : "bg-muted-foreground/30"
              )}
            >
              <span
                className={cn(
                  "absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300",
                  yearly ? "translate-x-7" : "translate-x-1"
                )}
              />
            </button>
            <span className={cn("text-sm font-medium flex items-center gap-2", yearly ? "text-foreground" : "text-muted-foreground")}>
              Yearly
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <div
              key={plan.key}
              className={cn(
                "relative rounded-2xl border-2 overflow-hidden bg-white transition-shadow duration-300 hover:shadow-xl",
                plan.color,
                plan.popular && "lg:-mt-4"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 text-center py-1.5 gradient-cta text-white text-xs font-semibold tracking-wider uppercase">
                  Most Popular
                </div>
              )}

              {/* Header */}
              <div className={cn("px-8 pt-8 pb-6", plan.popular && "pt-10")}>
                <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center mb-4", plan.iconBg)}>
                  <plan.icon className={cn("h-5 w-5", plan.iconColor)} />
                </div>
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.tagline}</p>

                {/* Price */}
                <div className="mt-6">
                  {plan.monthlyPrice ? (
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-bold text-foreground">
                        ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-muted-foreground text-sm pb-1">/{yearly ? "user/mo (billed yearly)" : "user/mo"}</span>
                    </div>
                  ) : (
                    <div className="text-4xl font-bold text-foreground">Custom</div>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">{plan.minUsers}</p>
                </div>
              </div>

              {/* CTA */}
              <div className="px-8 pb-6">
                <a href="#contact" className={cn(plan.ctaClass, "w-full justify-center")}>
                  {plan.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>

              <div className="h-px bg-border mx-8" />

              {/* Features */}
              <div className="px-8 pt-6 pb-8 space-y-3">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                  What&apos;s included
                </p>
                {plan.modules.map((m) => (
                  <div key={m} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{m}</span>
                  </div>
                ))}
                {plan.unavailable.map((m) => (
                  <div key={m} className="flex items-start gap-2.5 opacity-40">
                    <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground line-through">{m}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Compare table toggle */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setShowCompare(!showCompare)}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline transition-colors"
          >
            <HelpCircle className="h-4 w-4" />
            {showCompare ? "Hide" : "See full"} feature comparison
          </button>
        </div>

        {/* Full comparison table */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-500 ease-in-out",
            showCompare ? "max-h-[2000px] opacity-100 mt-10" : "max-h-0 opacity-0"
          )}
        >
          <div className="rounded-2xl border border-border bg-white overflow-hidden shadow-sm">
            {/* Table header */}
            <div className="grid grid-cols-4 bg-muted/50 border-b border-border">
              <div className="px-6 py-4 text-sm font-semibold text-muted-foreground">Feature</div>
              {plans.map((p) => (
                <div key={p.key} className="px-6 py-4 text-center">
                  <p className={cn("text-sm font-bold", p.popular ? "text-primary" : "text-foreground")}>{p.name}</p>
                  {p.monthlyPrice && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      ${yearly ? p.yearlyPrice : p.monthlyPrice}/user/mo
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Table rows */}
            {compareRows.map((row, i) => (
              <div
                key={row.feature}
                className={cn(
                  "grid grid-cols-4 border-b border-border last:border-0",
                  i % 2 === 0 ? "bg-white" : "bg-muted/20"
                )}
              >
                <div className="px-6 py-3.5 text-sm text-foreground">{row.feature}</div>
                <div className="px-6 py-3.5 text-center"><CompareCell value={row.starter} /></div>
                <div className="px-6 py-3.5 text-center"><CompareCell value={row.professional} /></div>
                <div className="px-6 py-3.5 text-center"><CompareCell value={row.enterprise} /></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-14 grid sm:grid-cols-3 gap-6 text-center">
          {[
            { title: "30-Day Free Trial", desc: "No credit card required. Full access to all features." },
            { title: "No Setup Fees", desc: "Go live quickly — our team handles the onboarding." },
            { title: "Cancel Anytime", desc: "Month-to-month flexibility. No cancellation penalties." },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl border border-border p-6">
              <CheckCircle2 className="h-6 w-6 text-primary mx-auto mb-3" />
              <p className="font-semibold text-foreground">{item.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <div className="mt-10 rounded-2xl gradient-hero p-10 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBoMXYxaC0xeiIgZmlsbD0id2hpdGUiLz48L2c+PC9zdmc+')]" />
          <div className="relative">
            <p className="text-sm font-semibold text-cyan-300 uppercase tracking-widest mb-3">Need a Custom Plan?</p>
            <h3 className="text-2xl lg:text-3xl font-bold mb-3">
              Large enterprise or unique requirements?
            </h3>
            <p className="text-white/70 max-w-xl mx-auto mb-7">
              We build tailored ERP solutions for complex organisations — multi-entity, multi-country, industry-specific compliance, and more. Talk to our team for a custom quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className={cn(buttonVariants({ size: "lg" }), "bg-white text-primary hover:bg-white/90 font-semibold")}
              >
                Contact Sales <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#contact"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white/40 text-white hover:bg-white/10")}
              >
                Schedule a Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
