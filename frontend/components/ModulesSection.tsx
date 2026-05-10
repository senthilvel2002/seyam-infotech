"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, ChevronRight } from "lucide-react";

interface Module {
  name: string;
  desc: string;
  hot?: boolean;
}

const erpModules: Module[] = [
  { name: "Business Intelligence", desc: "Real-time dashboards & predictive analytics", hot: true },
  { name: "Financial Accounting", desc: "GL, AP, AR, budgeting & financial statements" },
  { name: "CRM Module", desc: "Leads, contacts, deals & customer journey" },
  { name: "HR Management", desc: "Employee lifecycle, payroll & compliance" },
  { name: "Inventory Management", desc: "Stock control, valuation & reorder automation" },
  { name: "Supply Chain", desc: "Procurement, vendor management & demand planning" },
  { name: "Manufacturing Management", desc: "BOM, production orders & shop floor control" },
  { name: "Warehouse Management", desc: "Bin locations, pick/pack & goods receipt" },
  { name: "Project Costing", desc: "Budget tracking, timesheets & profitability" },
  { name: "Fixed Assets", desc: "Asset register, depreciation & disposal" },
  { name: "Quality Control", desc: "Inspection plans, NCR management & audits" },
  { name: "POS Module", desc: "Retail billing, cash management & reports", hot: true },
  { name: "Contract Management", desc: "Contract drafting, renewals & compliance" },
  { name: "Equipment Servicing", desc: "Preventive maintenance & work orders" },
];

const crmModules: Module[] = [
  { name: "Marketing Automation", desc: "Email campaigns, lead scoring & attribution" },
  { name: "Sales Pipeline", desc: "Deal management, forecasting & quotations" },
  { name: "Customer Service", desc: "Ticketing, SLA management & customer portal" },
  { name: "Business Process Management", desc: "Workflow automation & approval routing" },
];

const hcmModules: Module[] = [
  { name: "Workforce Management", desc: "Org structure, headcount & planning" },
  { name: "Recruitment & Onboarding", desc: "Job postings, interviews & onboarding flows" },
  { name: "Shift & Attendance", desc: "Biometric integration & shift scheduling" },
  { name: "Leave & Loans", desc: "Leave policies, applications & loan tracking" },
  { name: "Payroll", desc: "Salary processing, tax & compliance", hot: true },
  { name: "Performance Appraisals", desc: "KPI tracking, reviews & 360° feedback" },
  { name: "Training Management", desc: "Course catalog, enrollments & certifications" },
  { name: "ESS Portal", desc: "Employee self-service for HR requests" },
];

const tabs = [
  { value: "erp", label: "ERP Modules", modules: erpModules },
  { value: "crm", label: "CRM Modules", modules: crmModules },
  { value: "hcm", label: "HCM Modules", modules: hcmModules },
];

export default function ModulesSection() {
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);

  return (
    <section className="py-24 bg-white" id="modules">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
            Core Features
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Drive Efficiency With{" "}
            <span className="text-gradient">Integrated Modules</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every module connects seamlessly, creating a single source of truth across your entire organization.
          </p>
        </div>

        <Tabs defaultValue="erp" className="w-full">
          <div className="flex justify-center mb-10">
            <TabsList className="bg-muted p-1 rounded-xl">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="px-6 py-2.5 rounded-lg text-sm font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {tab.modules.map((mod) => (
                  <div
                    key={mod.name}
                    onMouseEnter={() => setHoveredModule(mod.name)}
                    onMouseLeave={() => setHoveredModule(null)}
                    className={`relative rounded-xl border p-5 cursor-pointer transition-all duration-300 group ${
                      hoveredModule === mod.name
                        ? "border-primary bg-primary text-white shadow-lg shadow-primary/20 -translate-y-0.5"
                        : "border-border bg-white hover:border-primary/50"
                    }`}
                  >
                    {mod.hot && (
                      <Badge className="absolute top-3 right-3 bg-orange-100 text-orange-600 border-orange-200 text-xs py-0">
                        Popular
                      </Badge>
                    )}
                    <div className={`w-2 h-2 rounded-full mb-3 transition-colors ${hoveredModule === mod.name ? "bg-white" : "bg-primary"}`} />
                    <h3 className={`font-semibold text-sm mb-1.5 transition-colors ${hoveredModule === mod.name ? "text-white" : "text-foreground"}`}>
                      {mod.name}
                    </h3>
                    <p className={`text-xs leading-relaxed transition-colors ${hoveredModule === mod.name ? "text-white/80" : "text-muted-foreground"}`}>
                      {mod.desc}
                    </p>
                    <div className={`flex items-center gap-1 mt-3 text-xs font-medium transition-opacity ${hoveredModule === mod.name ? "opacity-100 text-white" : "opacity-0"}`}>
                      Learn more <ChevronRight className="h-3 w-3" />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Bottom CTA */}
        <div className="mt-16 text-center gradient-cta rounded-2xl p-10 text-white">
          <h3 className="text-2xl lg:text-3xl font-bold mb-3">
            Power up your business operations with Seyam ERP!
          </h3>
          <p className="text-white/75 mb-6 text-lg">
            All modules work together seamlessly. Start with what you need, expand as you grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className={cn(buttonVariants({ size: "lg" }), "bg-white text-primary hover:bg-white/90 font-semibold")}
            >
              Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#contact"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white/40 text-white hover:bg-white/10")}
            >
              Talk to an Expert
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
