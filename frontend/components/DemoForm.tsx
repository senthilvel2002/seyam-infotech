"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2,
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  Loader2,
} from "lucide-react";

const needs = ["ERP", "CRM", "HCM", "AI Analytics", "POS", "Others"];

const countries = [
  "India", "United Arab Emirates", "Saudi Arabia",
  "Singapore", "United States", "United Kingdom",
  "Malaysia", "Qatar", "Kuwait", "Bahrain", "Oman", "Others",
];

const contactInfo = [
  { icon: Phone, label: "Call / WhatsApp", value: "+91 9025562729", href: "tel:+919025562729" },
  { icon: Mail, label: "Email Us", value: "senthilv979@gmail.com", href: "mailto:senthilv979@gmail.com" },
  { icon: MapPin, label: "Head Office", value: "Cuddalore, Tamil Nadu, India — 607804", href: "#" },
  { icon: Clock, label: "Working Hours", value: "Mon–Sat: 9 AM – 6 PM IST", href: "#" },
];

export default function DemoForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    need: "",
    country: "",
    message: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.need.trim()) {
      setError("Please select a primary business need.");
      return;
    }
    if (!form.country.trim()) {
      setError("Please select a country.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      let data: { success?: boolean; message?: string; code?: string } = {};
      try {
        data = await res.json();
      } catch {
        /* ignore */
      }

      if (res.ok) {
        setSubmitted(true);
        return;
      }

      const msg =
        typeof data.message === "string" && data.message.length > 0
          ? data.message
          : "Something went wrong. Please try again or email senthilv979@gmail.com.";

      if (data.code === "BACKEND_UNAVAILABLE" || res.status === 503) {
        setError(
          `${msg} You can also email us directly at senthilv979@gmail.com or WhatsApp +91 9025562729.`
        );
      } else {
        setError(msg);
      }
    } catch {
      setError(
        "Network error. Check your connection, or email senthilv979@gmail.com with your request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
                Get In Touch
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Request a{" "}
                <span className="text-gradient">Free Demo</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                See Seyam ERP in action. Our experts will walk you through a
                personalized demo tailored to your industry and business size.
              </p>
            </div>

            {/* What to expect */}
            <div className="space-y-3">
              <p className="font-semibold text-foreground">What to expect:</p>
              {[
                "30-minute personalized product walkthrough",
                "Live Q&A with an ERP specialist",
                "Custom implementation roadmap",
                "Transparent pricing — no hidden costs",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="space-y-4">
              {contactInfo.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                    <c.icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{c.label}</p>
                    <p className="text-sm font-medium text-foreground">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-border shadow-sm p-8">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Thank You!</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">
                    We&apos;ve received your request. Our team will contact you within
                    24 hours to schedule your personalized demo.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ fullName: "", email: "", phone: "", company: "", need: "", country: "", message: "" });
                    }}
                    className="mt-4"
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        placeholder="John Smith"
                        value={form.fullName}
                        onChange={(e) => handleChange("fullName", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Work Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 z-0">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name *</Label>
                      <Input
                        id="company"
                        placeholder="Acme Corp"
                        value={form.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label>Primary Business Need *</Label>
                      <Select
                        value={form.need || undefined}
                        onValueChange={(v) => handleChange("need", v ?? "")}
                        required
                      >
                        <SelectTrigger aria-invalid={!form.need && !!error}>
                          <SelectValue placeholder="Select requirement" />
                        </SelectTrigger>
                        <SelectContent>
                          {needs.map((n) => (
                            <SelectItem key={n} value={n}>{n}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Country *</Label>
                      <Select
                        value={form.country || undefined}
                        onValueChange={(v) => handleChange("country", v ?? "")}
                        required
                      >
                        <SelectTrigger aria-invalid={!form.country && !!error}>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((c) => (
                            <SelectItem key={c} value={c}>{c}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Business Requirements</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your business challenges and what you're looking to solve..."
                      className="min-h-[100px] resize-none"
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-destructive leading-relaxed">{error}</p>
                  )}

                  <p className="text-xs text-muted-foreground">
                    * All fields marked with asterisk are mandatory
                  </p>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gradient-cta border-0 text-white font-semibold"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Request Free Demo
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
