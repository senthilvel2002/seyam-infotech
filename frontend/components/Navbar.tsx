"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ChevronRight,
  ChevronDown,
  Cpu,
  BarChart3,
  Users,
  Boxes,
  Building2,
  Truck,
  Factory,
  ShoppingCart,
  Wrench,
  GraduationCap,
  Phone,
  Mail,
  Search,
  Menu,
  X,
  ArrowRight,
  Globe,
  Layers,
  Database,
  Zap,
  Shield,
  LineChart,
  BookOpen,
  FileText,
  Play,
  Star,
  Handshake,
} from "lucide-react";

/* ─── Nav Data ────────────────────────────────────── */
const products = [
  { name: "ERP Suite", desc: "Unified enterprise resource planning across all divisions", icon: Boxes, color: "text-blue-600" },
  { name: "CRM Platform", desc: "End-to-end customer relationship management", icon: Users, color: "text-violet-600" },
  { name: "HCM Module", desc: "Human capital management — payroll to appraisals", icon: Users, color: "text-emerald-600" },
  { name: "AI Analytics", desc: "Predictive intelligence and automated reporting", icon: Cpu, color: "text-amber-600", tag: "New" },
  { name: "POS Software", desc: "Smart point-of-sale with real-time inventory sync", icon: ShoppingCart, color: "text-pink-600" },
  { name: "Manufacturing MRP", desc: "Production planning and shop floor control", icon: Factory, color: "text-cyan-600" },
  { name: "Warehouse Management", desc: "Bin-level stock control and logistics automation", icon: Database, color: "text-indigo-600" },
  { name: "Supply Chain", desc: "Procurement, demand planning and vendor management", icon: Truck, color: "text-orange-600" },
];

const solutions = [
  { name: "Distribution & Wholesale", icon: Truck },
  { name: "Manufacturing", icon: Factory },
  { name: "Retail & POS", icon: ShoppingCart },
  { name: "Education", icon: GraduationCap },
  { name: "Construction", icon: Building2 },
  { name: "Field Services", icon: Wrench },
  { name: "Healthcare", icon: Shield },
  { name: "Automotive", icon: Zap },
];

const modules = [
  "Financial Accounting", "Business Intelligence", "CRM Module", "HR Management",
  "Inventory Management", "Supply Chain", "Project Costing", "Warehouse Management",
  "Fixed Assets", "Quality Control", "POS Module", "Contract Management",
];

const resources = [
  { label: "Blog & Insights", desc: "Industry trends and ERP best practices", icon: BookOpen },
  { label: "Case Studies", desc: "Real-world client success stories", icon: Star },
  { label: "Whitepapers", desc: "In-depth enterprise research guides", icon: FileText },
  { label: "Video Library", desc: "Product walkthroughs and tutorials", icon: Play },
  { label: "Partner Program", desc: "Join our global reseller network", icon: Handshake },
];

/* ─── Mega Menu ───────────────────────────────────── */
interface MegaMenuProps {
  isOpen: boolean;
  children: React.ReactNode;
}

function MegaMenuPanel({ isOpen, children }: MegaMenuProps) {
  return (
    <div
      className={cn(
        "absolute top-full left-1/2 -translate-x-1/2 mt-0 z-50 transition-all duration-200 ease-out",
        isOpen
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-2 pointer-events-none"
      )}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

/* ─── Nav Link with animated underline ───────────── */
interface NavLinkProps {
  label: string;
  isActive: boolean;
  onEnter: () => void;
  onLeave: () => void;
  scrolled: boolean;
}

function NavTrigger({ label, isActive, onEnter, onLeave, scrolled }: NavLinkProps) {
  return (
    <button
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={cn(
        "relative flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-150 group",
        scrolled
          ? isActive ? "text-primary" : "text-foreground hover:text-primary"
          : isActive ? "text-white" : "text-white/85 hover:text-white"
      )}
    >
      {label}
      <ChevronDown
        className={cn(
          "h-3.5 w-3.5 transition-transform duration-200",
          isActive && "rotate-180"
        )}
      />
      <span
        className={cn(
          "absolute bottom-0 left-3 right-3 h-0.5 rounded-full transition-all duration-200",
          scrolled ? "bg-primary" : "bg-white",
          isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
        )}
      />
    </button>
  );
}

/* ─── Main Navbar ─────────────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const leaveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = useCallback((name: string) => {
    if (leaveTimeout.current) clearTimeout(leaveTimeout.current);
    setActiveMenu(name);
  }, []);

  const closeMenu = useCallback(() => {
    leaveTimeout.current = setTimeout(() => setActiveMenu(null), 120);
  }, []);

  const keepOpen = useCallback(() => {
    if (leaveTimeout.current) clearTimeout(leaveTimeout.current);
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white shadow-sm border-b border-gray-100"
            : "bg-transparent"
        )}
      >
        {/* ── Announcement bar ── */}
        <div
          className={cn(
            "text-xs transition-all duration-300 overflow-hidden",
            scrolled ? "h-0 opacity-0" : "h-8 opacity-100 bg-primary/90"
          )}
        >
          <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between text-white/90">
            <div className="flex items-center gap-5">
              <a href="tel:+919025562729" className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Phone className="h-3 w-3" /> +91 9025562729
              </a>
              <a href="mailto:senthilv979@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail className="h-3 w-3" /> senthilv979@gmail.com
              </a>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <Globe className="h-3 w-3" />
              <span className="font-medium">Global Operations</span>
              <span className="text-white/50">|</span>
              <span>Head Office: Cuddalore, India — 607804</span>
            </div>
          </div>
        </div>

        {/* ── Main bar ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <a href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <div className="w-8 h-8 rounded-lg gradient-cta flex items-center justify-center shadow transition-transform duration-200 group-hover:scale-105">
                <BarChart3 className="h-4.5 w-4.5 text-white" />
              </div>
              <span className={cn(
                "text-lg font-bold tracking-tight transition-colors",
                scrolled ? "text-foreground" : "text-white"
              )}>
                Seyam<span className={scrolled ? "text-primary" : "text-cyan-300"}>Infotech</span>
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5" onMouseLeave={closeMenu}>

              {/* Products */}
              <div className="relative">
                <NavTrigger
                  label="Products"
                  isActive={activeMenu === "products"}
                  onEnter={() => openMenu("products")}
                  onLeave={closeMenu}
                  scrolled={scrolled}
                />
                <MegaMenuPanel isOpen={activeMenu === "products"}>
                  <div
                    className="w-[720px]"
                    onMouseEnter={keepOpen}
                    onMouseLeave={closeMenu}
                  >
                    <div className="px-6 pt-5 pb-3 border-b border-gray-100">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Products</p>
                      <p className="text-sm text-muted-foreground mt-0.5">Integrated modules for every business function</p>
                    </div>
                    <div className="p-4 grid grid-cols-2 gap-1">
                      {products.map((p) => (
                        <a
                          key={p.name}
                          href="#"
                          className="flex items-start gap-3 rounded-xl p-3.5 hover:bg-gray-50 transition-colors group/item"
                        >
                          <div className={cn("mt-0.5 w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0 transition-colors group-hover/item:bg-primary/10", p.color)}>
                            <p.icon className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-foreground group-hover/item:text-primary transition-colors">{p.name}</span>
                              {p.tag && (
                                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-primary/10 text-primary">{p.tag}</span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{p.desc}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                    <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">All products include free 30-day trial</span>
                      <a href="#contact" className="flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all">
                        View all products <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </MegaMenuPanel>
              </div>

              {/* Solutions */}
              <div className="relative">
                <NavTrigger
                  label="Solutions"
                  isActive={activeMenu === "solutions"}
                  onEnter={() => openMenu("solutions")}
                  onLeave={closeMenu}
                  scrolled={scrolled}
                />
                <MegaMenuPanel isOpen={activeMenu === "solutions"}>
                  <div
                    className="w-[640px]"
                    onMouseEnter={keepOpen}
                    onMouseLeave={closeMenu}
                  >
                    <div className="grid grid-cols-2 divide-x divide-gray-100">
                      <div className="p-5">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">By Industry</p>
                        <div className="space-y-1">
                          {solutions.map((s) => (
                            <a
                              key={s.name}
                              href="#"
                              className="flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-gray-50 transition-colors group/sol"
                            >
                              <s.icon className="h-4 w-4 text-muted-foreground group-hover/sol:text-primary transition-colors flex-shrink-0" />
                              <span className="text-sm text-foreground group-hover/sol:text-primary transition-colors">{s.name}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">By Module</p>
                        <div className="grid grid-cols-1 gap-0.5">
                          {modules.map((m) => (
                            <a
                              key={m}
                              href="#"
                              className="flex items-center gap-2 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors group/mod text-sm text-muted-foreground hover:text-primary"
                            >
                              <ChevronRight className="h-3 w-3 text-primary/50 group-hover/mod:text-primary transition-colors flex-shrink-0" />
                              {m}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </MegaMenuPanel>
              </div>

              {/* Resources */}
              <div className="relative">
                <NavTrigger
                  label="Resources"
                  isActive={activeMenu === "resources"}
                  onEnter={() => openMenu("resources")}
                  onLeave={closeMenu}
                  scrolled={scrolled}
                />
                <MegaMenuPanel isOpen={activeMenu === "resources"}>
                  <div
                    className="w-[320px]"
                    onMouseEnter={keepOpen}
                    onMouseLeave={closeMenu}
                  >
                    <div className="p-4 space-y-1">
                      {resources.map((r) => (
                        <a
                          key={r.label}
                          href="#"
                          className="flex items-start gap-3 rounded-xl p-3 hover:bg-gray-50 transition-colors group/res"
                        >
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <r.icon className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground group-hover/res:text-primary transition-colors">{r.label}</p>
                            <p className="text-xs text-muted-foreground">{r.desc}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </MegaMenuPanel>
              </div>

              {/* Simple links */}
              {["About", "Pricing"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium transition-colors duration-150 group",
                    scrolled ? "text-foreground hover:text-primary" : "text-white/85 hover:text-white"
                  )}
                >
                  {item}
                  <span className={cn(
                    "absolute bottom-0 left-3 right-3 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200",
                    scrolled ? "bg-primary" : "bg-white"
                  )} />
                </a>
              ))}
            </nav>

            {/* Right actions */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                  scrolled ? "hover:bg-muted text-muted-foreground" : "hover:bg-white/15 text-white/80"
                )}
              >
                <Search className="h-4 w-4" />
              </button>

              <a
                href="#contact"
                className={cn(
                  "text-sm font-medium px-4 py-1.5 rounded-lg transition-colors",
                  scrolled
                    ? "text-foreground hover:bg-muted"
                    : "text-white/85 hover:text-white hover:bg-white/10"
                )}
              >
                Sign In
              </a>

              <a
                href="#contact"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  scrolled
                    ? "gradient-cta border-0 text-white shadow-sm"
                    : "bg-white text-primary hover:bg-white/90 border-0"
                )}
              >
                Free Demo
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "lg:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-all",
                scrolled ? "hover:bg-muted text-foreground" : "hover:bg-white/15 text-white"
              )}
              aria-label="Toggle menu"
            >
              <div className="relative w-5 h-5">
                <span className={cn(
                  "absolute left-0 w-5 h-0.5 rounded-full transition-all duration-300",
                  scrolled ? "bg-foreground" : "bg-white",
                  mobileOpen ? "top-2 rotate-45" : "top-0.5"
                )} />
                <span className={cn(
                  "absolute left-0 top-2 w-5 h-0.5 rounded-full transition-all duration-300",
                  scrolled ? "bg-foreground" : "bg-white",
                  mobileOpen ? "opacity-0 translate-x-2" : "opacity-100"
                )} />
                <span className={cn(
                  "absolute left-0 w-5 h-0.5 rounded-full transition-all duration-300",
                  scrolled ? "bg-foreground" : "bg-white",
                  mobileOpen ? "top-2 -rotate-45" : "top-3.5"
                )} />
              </div>
            </button>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-100",
            mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {[
              { label: "Products", key: "products" },
              { label: "Solutions", key: "solutions" },
              { label: "Resources", key: "resources" },
            ].map(({ label, key }) => (
              <div key={key}>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === key ? null : key)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-gray-50 text-sm font-medium text-foreground transition-colors"
                >
                  {label}
                  <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", mobileExpanded === key && "rotate-180")} />
                </button>
                <div className={cn("overflow-hidden transition-all duration-200", mobileExpanded === key ? "max-h-96" : "max-h-0")}>
                  <div className="px-4 pb-2 grid grid-cols-2 gap-1">
                    {key === "products" && products.slice(0, 6).map((p) => (
                      <a key={p.name} href="#" className="flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-gray-50 text-xs text-muted-foreground hover:text-foreground transition-colors">
                        <p.icon className={cn("h-3.5 w-3.5 flex-shrink-0", p.color)} />
                        {p.name}
                      </a>
                    ))}
                    {key === "solutions" && solutions.map((s) => (
                      <a key={s.name} href="#" className="flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-gray-50 text-xs text-muted-foreground hover:text-foreground transition-colors">
                        <s.icon className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
                        {s.name}
                      </a>
                    ))}
                    {key === "resources" && resources.map((r) => (
                      <a key={r.label} href="#" className="flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-gray-50 text-xs text-muted-foreground hover:text-foreground transition-colors">
                        <r.icon className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
                        {r.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {["About", "Pricing"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center px-4 py-3 rounded-xl hover:bg-gray-50 text-sm font-medium text-foreground transition-colors"
              >
                {item}
              </a>
            ))}

            <div className="pt-3 pb-2 flex flex-col gap-2.5 border-t border-gray-100 mt-2">
              <a href="#contact" onClick={() => setMobileOpen(false)} className={cn(buttonVariants({ variant: "outline" }), "w-full justify-center")}>
                Sign In
              </a>
              <a href="#contact" onClick={() => setMobileOpen(false)} className={cn(buttonVariants(), "w-full justify-center gradient-cta border-0 text-white")}>
                Request Free Demo
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── Search overlay ── */}
      <div
        className={cn(
          "fixed inset-0 z-[60] transition-all duration-200",
          searchOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity",
            searchOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setSearchOpen(false)}
        />
        <div
          className={cn(
            "absolute top-0 left-0 right-0 bg-white shadow-xl transition-transform duration-300",
            searchOpen ? "translate-y-0" : "-translate-y-full"
          )}
        >
          <div className="max-w-3xl mx-auto px-6 py-5 flex items-center gap-4">
            <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            <input
              autoFocus={searchOpen}
              type="text"
              placeholder="Search products, modules, industries..."
              className="flex-1 text-lg outline-none bg-transparent placeholder:text-muted-foreground/60"
            />
            <button onClick={() => setSearchOpen(false)} className="p-1 hover:bg-muted rounded-lg transition-colors">
              <X className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
          <div className="border-t border-gray-100 px-6 py-3 flex items-center gap-6 text-xs text-muted-foreground">
            <span>Popular:</span>
            {["ERP Software", "AI Analytics", "Payroll Management", "Inventory Control"].map((q) => (
              <button key={q} className="hover:text-primary transition-colors">{q}</button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
