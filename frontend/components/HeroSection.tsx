"use client";

import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Play,
  Star,
  TrendingUp,
  Shield,
  Zap,
  CheckCircle2,
} from "lucide-react";

const stats = [
  { value: "500+", label: "Enterprise Clients" },
  { value: "15+", label: "Years Experience" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "24/7", label: "Support" },
];

const highlights = [
  "AI-Powered Automation",
  "Real-time Analytics",
  "Cloud-native Platform",
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen gradient-hero flex flex-col overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBoMXYxaC0xeiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvZz48L3N2Zz4=')] opacity-40" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="relative flex-1 flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className="border-white/30 text-white/90 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm"
              >
                <Star className="h-3.5 w-3.5 mr-1.5 text-yellow-400 fill-yellow-400" />
                #1 AI-Powered ERP Platform
              </Badge>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight tracking-tight">
                Automate.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                  Accelerate.
                </span>
                <br />
                Dominate.
              </h1>
              <p className="text-lg lg:text-xl text-white/75 max-w-xl leading-relaxed">
                Seyam Infotech&apos;s next-generation ERP software unifies your entire
                business — Finance, CRM, HCM, Supply Chain, Manufacturing — all
                powered by AI for smarter decisions and faster growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {highlights.map((h) => (
                <div key={h} className="flex items-center gap-1.5 text-white/80 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  {h}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white text-primary hover:bg-white/90 shadow-xl font-semibold text-base px-8"
                )}
              >
                Get Free Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#about"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-white/30 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm font-semibold text-base px-8"
                )}
              >
                <Play className="mr-2 h-4 w-4 fill-white" />
                Watch Demo
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white/30 bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-xs font-bold text-white"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-white/75 text-sm">
                <span className="text-white font-semibold">500+</span> businesses trust us
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
                <span className="text-white/75 text-sm ml-1">4.8/5</span>
              </div>
            </div>
          </div>

          {/* Right - Dashboard preview card */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Main dashboard card */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider">Business Overview</p>
                    <p className="text-white font-bold text-lg">Real-Time Dashboard</p>
                  </div>
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/30">Live</Badge>
                </div>

                {/* Metric cards */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: "Revenue", value: "₹24.8L", change: "+18.2%", icon: TrendingUp, color: "text-green-400" },
                    { label: "Orders", value: "1,842", change: "+12.4%", icon: Zap, color: "text-blue-400" },
                    { label: "Inventory", value: "94.2%", change: "On track", icon: Shield, color: "text-cyan-400" },
                    { label: "Efficiency", value: "99.1%", change: "+3.8%", icon: CheckCircle2, color: "text-purple-400" },
                  ].map((m) => (
                    <div key={m.label} className="bg-white/5 rounded-xl p-3 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-white/50 text-xs">{m.label}</p>
                        <m.icon className={`h-3.5 w-3.5 ${m.color}`} />
                      </div>
                      <p className="text-white font-bold text-lg">{m.value}</p>
                      <p className={`text-xs ${m.color}`}>{m.change}</p>
                    </div>
                  ))}
                </div>

                {/* Bar chart simulation */}
                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                  <p className="text-white/50 text-xs mb-3">Monthly Performance</p>
                  <div className="flex items-end gap-1.5 h-16">
                    {[60, 75, 55, 90, 70, 85, 95, 80, 100, 88, 92, 98].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-blue-500 to-cyan-400 opacity-80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating mini cards */}
              <div className="absolute -left-8 top-1/4 bg-white rounded-xl p-3 shadow-xl border border-border w-36 animate-float">
                <p className="text-xs text-muted-foreground">AI Prediction</p>
                <p className="text-sm font-bold text-foreground">+24% Growth</p>
                <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                  <div className="bg-primary h-1.5 rounded-full w-3/4" />
                </div>
              </div>

              <div className="absolute -right-6 bottom-1/4 bg-white rounded-xl p-3 shadow-xl border border-border w-40 animate-float" style={{ animationDelay: "2s" }}>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <p className="text-xs text-muted-foreground">All Systems</p>
                </div>
                <p className="text-sm font-bold text-green-600">Operational</p>
                <p className="text-xs text-muted-foreground">99.9% Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative border-t border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={s.label} className={`text-center ${i < 3 ? "border-r border-white/10 last:border-0" : ""}`}>
                <p className="text-3xl font-bold text-white">{s.value}</p>
                <p className="text-white/60 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
