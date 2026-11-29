"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FAQ } from "@/components/shared/FAQ";
import { siteConfig } from "@/config/site";
import { programs } from "@/data/programs";
import {
  ShieldAlert,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ArrowUpRight,
  Info,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: "strength-conditioning",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = "Full name is required.";
    }
    if (!formData.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required.";
    } else if (formData.phone.trim().length < 7) {
      errs.phone = "Please enter a valid phone number.";
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      program: "strength-conditioning",
      message: "",
    });
    setSubmitted(false);
  };

  const contactFAQs = [
    {
      question: "What happens after I submit this inquiry?",
      answer:
        "In a live club setting, a concierge director reviews your movement background and arranges a private 60-minute movement audit. Note: As this is a portfolio demonstration website, submissions are not transmitted to any server.",
    },
    {
      question: "Are drop-ins permitted at APEX?",
      answer:
        "No. To maintain complete privacy and guarantee platform availability for members, APEX does not permit unannounced commercial drop-ins. All visits must be scheduled in advance.",
    },
    {
      question: "What should I bring to my initial consultation?",
      answer:
        "Please arrive in standard athletic apparel and flat-soled lifting shoes (or socks) suitable for movement screening, joint range assessment, and barbell diagnostics.",
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
        <Container size="wide">
          <div className="max-w-3xl">
            <Badge variant="accent" className="mb-4">
              Private Concierge
            </Badge>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
              INITIATE YOUR<br />
              <span className="text-accent underline decoration-accent/30 underline-offset-8">
                MOVEMENT AUDIT.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-foreground-secondary leading-relaxed font-light">
              Take the first step toward the APEX standard. Schedule a comprehensive diagnostic with our strength directors or inquire regarding capped membership availability.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Grid: Form & Concierge Details */}
      <section className="py-24 sm:py-32">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Form Column */}
            <div className="lg:col-span-7 bg-background-secondary border border-border p-8 sm:p-12 relative">
              {/* Prototype Notice Alert */}
              <div className="mb-8 p-4 bg-background border border-border/80 flex items-start space-x-3 text-xs text-foreground-muted font-mono">
                <ShieldAlert className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <p>
                  <strong className="text-accent uppercase font-bold">Interactive Demo Notice:</strong>{" "}
                  This form features active client-side validation and a simulation preview. No personal data is stored or transmitted over any network.
                </p>
              </div>

              {submitted ? (
                /* Success Simulation State */
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 bg-accent/10 border border-accent/30 text-accent flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl uppercase tracking-tight text-foreground">
                    SAMPLE SUBMISSION CAPTURED
                  </h3>
                  <div className="bg-background border border-border p-6 max-w-md mx-auto text-left text-xs font-mono space-y-2 text-foreground-secondary">
                    <div className="text-accent font-bold pb-2 border-b border-border">
                      Client-Side Prototype Preview:
                    </div>
                    <div><strong>Full Name:</strong> {formData.fullName}</div>
                    <div><strong>Email:</strong> {formData.email}</div>
                    <div><strong>Phone:</strong> {formData.phone}</div>
                    <div><strong>Program:</strong> {formData.program}</div>
                    {formData.message && (
                      <div><strong>Message:</strong> {formData.message}</div>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-foreground-muted max-w-md mx-auto">
                    In a production client deployment, this form triggers automated concierge notifications and calendar integration.
                  </p>
                  <Button onClick={resetForm} variant="outline" size="md">
                    Reset Form Simulation
                  </Button>
                </div>
              ) : (
                /* Interactive Form */
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-mono uppercase tracking-wider text-foreground mb-2"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Alexander Vance"
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-accent transition-colors"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-400 mt-1.5 font-mono">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-mono uppercase tracking-wider text-foreground mb-2"
                      >
                        Email Address <span className="text-accent">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. alex@company.com"
                        className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-accent transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400 mt-1.5 font-mono">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-mono uppercase tracking-wider text-foreground mb-2"
                      >
                        Phone Number <span className="text-accent">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="e.g. +1 (555) 019-2834"
                        className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-accent transition-colors"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-400 mt-1.5 font-mono">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Interested Program */}
                  <div>
                    <label
                      htmlFor="program"
                      className="block text-xs font-mono uppercase tracking-wider text-foreground mb-2"
                    >
                      Program of Primary Interest
                    </label>
                    <select
                      id="program"
                      value={formData.program}
                      onChange={(e) =>
                        setFormData({ ...formData, program: e.target.value })
                      }
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors cursor-pointer"
                    >
                      {programs.map((prog) => (
                        <option key={prog.slug} value={prog.slug}>
                          {prog.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-mono uppercase tracking-wider text-foreground mb-2"
                    >
                      Current Training Background or Goals
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Briefly describe your current training frequency, prior injuries, or specific physical targets..."
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" variant="primary" size="lg" className="w-full group">
                    <span>Submit Free Session Inquiry</span>
                    <Send className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </form>
              )}
            </div>

            {/* Concierge Info Column */}
            <div className="lg:col-span-5 space-y-8">
              {/* Location & Hours Card */}
              <div className="bg-background-secondary border border-border p-8 space-y-6">
                <h3 className="font-display text-2xl uppercase tracking-tight text-foreground">
                  CLUB SANCTUARY
                </h3>

                <div className="space-y-4 text-xs sm:text-sm text-foreground-secondary">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">
                        {siteConfig.contact.addressPlaceholder}
                      </p>
                      <p className="text-foreground-muted">{siteConfig.contact.cityState}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono text-foreground">
                        {siteConfig.contact.emailPlaceholder}
                      </p>
                      <p className="text-xs text-foreground-muted">24-hour response turnaround</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono text-foreground">
                        {siteConfig.contact.phonePlaceholder}
                      </p>
                      <p className="text-xs text-foreground-muted">Direct concierge line</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 pt-3 border-t border-border/50">
                    <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div className="space-y-1 font-mono text-xs">
                      <p className="text-foreground font-semibold uppercase">Operating Hours</p>
                      <p>Mon – Fri: {siteConfig.contact.hours.weekdays}</p>
                      <p>Saturday: {siteConfig.contact.hours.saturday}</p>
                      <p>Sunday: {siteConfig.contact.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Concierge Simulation */}
              <div className="bg-background-secondary border border-border p-8 flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs text-accent uppercase tracking-widest block">
                    Immediate Inquiries
                  </span>
                  <h4 className="font-display text-xl uppercase tracking-tight text-foreground mt-1">
                    WhatsApp Concierge
                  </h4>
                  <p className="text-xs text-foreground-muted mt-1">
                    {siteConfig.contact.whatsappPlaceholder}
                  </p>
                </div>
                <div className="w-11 h-11 bg-accent text-background flex items-center justify-center font-bold">
                  <MessageSquare className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact FAQ */}
      <section className="py-20 sm:py-28 bg-background-secondary border-t border-border">
        <Container size="default">
          <SectionHeading
            tag="Inquiry Policies"
            title="CONSULTATION & VISIT PROTOCOLS."
            subtitle="Everything you need to know prior to your initial arrival at APEX."
            align="center"
          />
          <FAQ items={contactFAQs} className="mt-12" />
        </Container>
      </section>
    </div>
  );
}
