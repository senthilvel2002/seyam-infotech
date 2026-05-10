import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircle } from "lucide-react";

const faqs = [
  {
    q: "What is Seyam Infotech ERP?",
    a: "Seyam Infotech ERP is a full-fledged, AI-powered Enterprise Resource Planning platform that unifies all critical business operations — financial accounting, CRM, HCM, supply chain, manufacturing, and more — into a single, composable system. It is available as both a cloud-based SaaS solution and an on-premise deployment.",
  },
  {
    q: "How long does ERP implementation take?",
    a: "With our industry-ready templates and rapid deployment methodology, most businesses go live in 4–8 weeks. Complex multi-entity or heavily customized implementations may take 3–6 months. Our team provides end-to-end project management to ensure minimal disruption to your existing operations.",
  },
  {
    q: "Is Seyam ERP suitable for small and medium businesses?",
    a: "Absolutely. Seyam ERP is designed to scale with your business. We offer modular pricing so you can start with the modules you need (like Finance + Inventory) and add more as you grow. Our thin-client architecture means low hardware costs and faster ROI.",
  },
  {
    q: "Does Seyam ERP support multiple currencies and tax compliance?",
    a: "Yes. Seyam ERP natively supports multi-currency transactions, real-time forex rate updates, and automatic tax calculation including GST, VAT, and other regional tax structures across India, UAE, Saudi Arabia, and other markets we serve.",
  },
  {
    q: "What kind of AI capabilities does the ERP include?",
    a: "Seyam AI includes predictive demand forecasting, automated invoice reconciliation, anomaly detection for financial irregularities, natural language query for reports, intelligent approval routing, and AI-powered insights surfaced directly within dashboards — all built in, not as add-ons.",
  },
  {
    q: "How is data security handled?",
    a: "Seyam ERP uses enterprise-grade encryption (AES-256) at rest and in transit, role-based access controls, full audit trails, and supports Single Sign-On (SSO). Our cloud infrastructure is hosted on ISO 27001 certified data centers with 99.9% SLA uptime and 24/7 security monitoring.",
  },
  {
    q: "Can I integrate Seyam ERP with existing tools?",
    a: "Yes. Seyam ERP offers a comprehensive REST API and pre-built connectors for popular tools including payment gateways, e-commerce platforms, HRMS systems, logistics providers, and WhatsApp Business API for instant communication.",
  },
  {
    q: "What support options are available?",
    a: "We provide 24/7 technical support via phone, email, and live chat. Dedicated account managers are assigned to enterprise clients. We also offer comprehensive onboarding training, video library access, and an extensive knowledge base portal.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
            FAQs
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Frequently Asked{" "}
            <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about Seyam Infotech ERP. Can&apos;t find your answer?
            Chat with our team.
          </p>
        </div>

        <Accordion className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border border-border rounded-xl px-6 shadow-sm bg-white data-[state=open]:border-primary/30 data-[state=open]:shadow-md transition-all"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline hover:text-primary py-5 text-base">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Still have questions */}
        <div className="mt-12 text-center bg-muted rounded-2xl p-8">
          <MessageCircle className="h-10 w-10 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-foreground text-xl mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">
            Our experts are ready to help. Get personalized answers for your specific business.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#contact" className={cn(buttonVariants(), "gradient-cta border-0 text-white")}>
              Talk to an Expert
            </a>
            <a href="mailto:info@seyaminfotech.com" className={cn(buttonVariants({ variant: "outline" }))}>
              Send Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
