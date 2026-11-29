"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border py-3 shadow-xl"
            : "bg-transparent py-5"
        )}
      >
        <Container size="wide" className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <div className="w-8 h-8 bg-accent text-background flex items-center justify-center font-display font-black text-lg transition-transform group-hover:scale-105">
              ▲
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl tracking-tight uppercase text-foreground leading-none">
                APEX
              </span>
              <span className="text-[9px] uppercase tracking-widest text-foreground-muted leading-tight font-mono">
                Performance Club
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center space-x-1 lg:space-x-2"
          >
            {siteConfig.navItems.map((item) => {
              const isActive = pathname === item.href;

              if (item.isSpecial) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center px-3.5 py-1.5 text-xs font-display uppercase tracking-wider text-accent border border-accent/40 bg-accent/5 hover:bg-accent hover:text-background transition-all duration-200 mr-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                    {item.label}
                  </Link>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 text-xs uppercase font-medium tracking-widest transition-colors duration-200 relative group",
                    isActive
                      ? "text-accent font-semibold"
                      : "text-foreground-secondary hover:text-foreground"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA and Mobile Toggle */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="hidden sm:block">
              <Button href="/contact" variant="primary" size="sm">
                Book a Free Session
              </Button>
            </div>

            {/* Mobile / Tablet Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile navigation"
              className="xl:hidden p-2 text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
