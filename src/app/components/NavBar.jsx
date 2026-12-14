"use client";
import { useCallback, useEffect, useState } from "react";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#image-gallery", label: "Certificates" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  const onToggle = useCallback(() => setOpen((v) => !v), []);

  // Track scroll depth and active section for the liquid glass dock
  useEffect(() => {
    const sectionIds = ["home", "about", "image-gallery", "skills", "projects", "contact"];

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      let current = "#home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = `#${id}`;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll for anchor links and close mobile menu after click
  useEffect(() => {
    const handler = (e) => {
      const target = e.target.closest("a[href^='#']");
      if (!target) return;
      const id = target.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        const offset = 104;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
      setOpen(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
      <nav
        className={`mx-auto max-w-5xl rounded-full liquid-glass-nav transition-all duration-300 ${
          scrolled ? "py-2.5 px-4 sm:px-5" : "py-3 px-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Mark (custom logo + solid typography, zero gradient text) */}
          <a href="#home" className="group flex items-center gap-3">
            <img
              src="/assets/logo.png"
              alt="Saw Bhone Htet Logo"
              className="h-9 w-9 rounded-full object-cover border border-[#4af0dc]/40 bg-[#fff8e7] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#eef8f7]">
              Saw Bhone Htet
              <span className="text-[#4af0dc]">.</span>
            </span>
          </a>

          {/* Desktop Liquid Pill Links */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.03] p-1 border border-white/[0.06]">
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-[#4af0dc]/15 text-[#4af0dc] border border-[#4af0dc]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                      : "text-[#90adb2] border border-transparent hover:text-[#eef8f7] hover:bg-white/[0.05]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Desktop Quick CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide btn-accent"
            >
              <span>Let&apos;s Talk</span>
              <i className="fas fa-arrow-up-right-from-square text-[10px]" />
            </a>

            <button
              onClick={onToggle}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#eef8f7] hover:border-[#4af0dc]/40 hover:text-[#4af0dc] transition-colors"
            >
              <i className={`fas ${open ? "fa-times" : "fa-bars"} text-base`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Liquid Glass Drawer */}
      <div
        className={`mx-auto mt-3 max-w-5xl overflow-hidden transition-all duration-300 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="liquid-glass-nav rounded-3xl p-3 space-y-1">
          <a
            href="#home"
            className={`block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
              active === "#home"
                ? "bg-[#4af0dc]/15 text-[#4af0dc]"
                : "text-[#90adb2] hover:bg-white/[0.05] hover:text-[#eef8f7]"
            }`}
          >
            Home
          </a>
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#4af0dc]/15 text-[#4af0dc]"
                    : "text-[#90adb2] hover:bg-white/[0.05] hover:text-[#eef8f7]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
