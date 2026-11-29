import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { programs } from "@/data/programs";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-secondary border-t border-border mt-auto pt-16 pb-12 text-foreground-secondary">
      <Container size="wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-border/60">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent text-background flex items-center justify-center font-display font-black text-lg">
                ▲
              </div>
              <span className="font-display text-2xl uppercase tracking-tight text-foreground">
                APEX<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="font-display text-lg uppercase tracking-tight text-foreground/90 max-w-sm">
              &ldquo;{siteConfig.brandStatement}&rdquo;
            </p>
            <p className="text-sm text-foreground-secondary/80 max-w-md leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="pt-2">
              <span className="inline-block text-[11px] font-mono tracking-widest text-accent uppercase bg-accent/10 border border-accent/20 px-3 py-1">
                Portfolio Showcase by Veloiz Studios
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-display text-sm uppercase tracking-wider text-foreground">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-accent transition-colors duration-150 flex items-center group"
                  >
                    <span>{item.label}</span>
                    {item.isSpecial && (
                      <span className="ml-1.5 text-[10px] text-accent font-mono uppercase">
                        [Special]
                      </span>
                    )}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="hover:text-accent transition-colors duration-150 text-accent font-medium"
                >
                  Book Free Session →
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs Links */}
          <div className="space-y-4">
            <h4 className="font-display text-sm uppercase tracking-wider text-foreground">
              Programs
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {programs.map((prog) => (
                <li key={prog.slug}>
                  <Link
                    href="/programs"
                    className="hover:text-accent transition-colors duration-150 line-clamp-1"
                  >
                    {prog.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge & Hours */}
          <div className="space-y-4">
            <h4 className="font-display text-sm uppercase tracking-wider text-foreground">
              Club Concierge
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-foreground-secondary">
              <p className="text-foreground font-medium">
                {siteConfig.contact.addressPlaceholder}
              </p>
              <p className="text-xs text-foreground-muted">
                {siteConfig.contact.cityState}
              </p>
              <div className="pt-2">
                <p className="text-xs font-mono text-accent">
                  {siteConfig.contact.emailPlaceholder}
                </p>
                <p className="text-xs font-mono text-foreground-muted">
                  {siteConfig.contact.phonePlaceholder}
                </p>
              </div>
              <div className="pt-3 border-t border-border/40 text-[11px] font-mono text-foreground-muted space-y-1">
                <p>Weekdays: {siteConfig.contact.hours.weekdays}</p>
                <p>Weekends: {siteConfig.contact.hours.saturday}</p>
              </div>
            </div>

            {/* Social Placeholder */}
            <div className="pt-3">
              <span className="text-[11px] uppercase tracking-widest text-foreground-muted block mb-2 font-mono">
                Connect
              </span>
              <div className="flex space-x-3 text-xs">
                {["Instagram", "YouTube", "LinkedIn"].map((platform) => (
                  <span
                    key={platform}
                    className="text-foreground-secondary hover:text-accent cursor-pointer transition-colors inline-flex items-center"
                  >
                    {platform} <ArrowUpRight className="w-3 h-3 ml-0.5 opacity-60" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer and Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between text-xs text-foreground-muted gap-4">
          <p className="max-w-2xl leading-relaxed">
            &copy; {currentYear} APEX Performance Club. A flagship demonstration project created by Veloiz Studios. All trainers, member stories, testimonials, and contact details are illustrative concepts for portfolio demonstration purposes.
          </p>
          <div className="flex items-center space-x-6 shrink-0">
            <span className="hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Terms of Membership</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Site Notice</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
