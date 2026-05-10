import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Brain,
  Code2,
  Layers,
  Award,
  ArrowUpRight,
  ExternalLink,
  Globe,
} from "lucide-react";

const expertise = [
  { icon: Brain, label: "AI & LLM Engineering", detail: "RAG, Vector Databases, Prompt Engineering" },
  { icon: Layers, label: "ERP Architecture", detail: "SAP concepts, enterprise workflow design" },
  { icon: Code2, label: "Full-Stack Development", detail: "Next.js, FastAPI, PostgreSQL, Docker" },
  { icon: Globe, label: "IT Operations", detail: "Infrastructure, document control systems" },
];

const timeline = [
  {
    role: "Founder & CEO",
    company: "Seyam Infotech",
    period: "2025 – Present",
    desc: "Building AI-powered ERP solutions for businesses across India and the Middle East.",
  },
  {
    role: "IT Admin & Document Controller",
    company: "Electromechanical Company, Oman",
    period: "2024 – Present",
    desc: "Managing IT infrastructure and observing real-world ERP gaps in construction operations.",
  },
  {
    role: "AI Developer",
    company: "SCH Supply Chain Hub, Bangalore",
    period: "2024",
    desc: "Promoted by CEO after winning company-wide AI hackathon. Led 6-month AI-driven ERP implementation platform project.",
  },
];

export default function FounderSection() {
  return (
    <section id="about-founder" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
            Leadership
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Behind <span className="text-gradient">Seyam Infotech</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Founded by an AI engineer and ERP architect with hands-on experience building enterprise systems from the ground up.
          </p>
        </div>

        {/* Main card */}
        <div className="rounded-3xl border border-border overflow-hidden bg-white shadow-sm">
          <div className="grid lg:grid-cols-5">

            {/* Left — profile */}
            <div className="lg:col-span-2 gradient-hero p-10 flex flex-col justify-between relative overflow-hidden">
              {/* Subtle pattern */}
              <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBoMXYxaC0xeiIgZmlsbD0id2hpdGUiLz48L2c+PC9zdmc+')]" />

              <div className="relative space-y-6">
                {/* Avatar */}
                <div className="w-24 h-24 rounded-2xl bg-white/15 border-2 border-white/30 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-3xl font-bold text-white">SV</span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">Senthil vel Sekar</h3>
                  <p className="text-cyan-200 font-medium mt-1">Founder & CEO, Seyam Infotech</p>
                  <p className="text-white/60 text-sm mt-1">AI Engineer · ERP Architect · Full-Stack Developer</p>
                </div>

                <p className="text-white/75 text-sm leading-relaxed">
                  I design and build intelligent enterprise systems powered by AI — from LLM-driven ERP automation to scalable full-stack platforms. Turning complex business challenges into clean, engineered solutions.
                </p>

                {/* Achievements */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-sm text-white/80">
                    <Award className="h-4 w-4 text-cyan-300 flex-shrink-0" />
                    <span>AI Hackathon Winner — First Prize</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-white/80">
                    <Brain className="h-4 w-4 text-cyan-300 flex-shrink-0" />
                    <span>6+ months AI-Driven ERP Platform</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-white/80">
                    <Code2 className="h-4 w-4 text-cyan-300 flex-shrink-0" />
                    <span>B.E. CSE — Anna University (CGPA 8.2)</span>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="relative flex items-center gap-3 mt-8">
                <a
                  href="https://senthilvel2002.github.io/Portfolio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/25 px-4 py-2 rounded-lg transition-colors"
                >
                  Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://github.com/senthilvel2002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center transition-colors"
                  aria-label="GitHub"
                >
                  <svg className="h-4 w-4 text-white fill-white" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/senthil-vel-sekar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="h-4 w-4 text-white fill-white" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Right — details */}
            <div className="lg:col-span-3 p-10 space-y-10">
              {/* Expertise */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-5">Core Expertise</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {expertise.map((e) => (
                    <div key={e.label} className="flex items-start gap-3 p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-primary/[0.02] transition-colors group">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <e.icon className="h-4.5 w-4.5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{e.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{e.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career timeline */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-5">Career Path</p>
                <div className="space-y-4 relative">
                  <div className="absolute left-3.5 top-0 bottom-0 w-px bg-border" />
                  {timeline.map((t, i) => (
                    <div key={i} className="flex gap-5 pl-0">
                      <div className="relative flex-shrink-0">
                        <div className={cn(
                          "w-7 h-7 rounded-full border-2 flex items-center justify-center bg-white",
                          i === 0 ? "border-primary" : "border-border"
                        )}>
                          <div className={cn("w-2.5 h-2.5 rounded-full", i === 0 ? "bg-primary" : "bg-muted-foreground/30")} />
                        </div>
                      </div>
                      <div className="pb-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold text-foreground">{t.role}</p>
                            <p className="text-xs text-primary font-medium">{t.company}</p>
                          </div>
                          <span className="text-xs text-muted-foreground whitespace-nowrap bg-muted px-2 py-1 rounded-md">{t.period}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{t.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-border">
                <a
                  href="https://senthilvel2002.github.io/Portfolio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants(), "gradient-cta border-0 text-white group")}
                >
                  View Full Portfolio
                  <ExternalLink className="ml-2 h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href="#contact"
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  Schedule a Meeting
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
