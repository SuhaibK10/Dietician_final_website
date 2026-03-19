"use client";
import { useState, useEffect } from "react";
import { SITE, NAV_LINKS } from "@/lib/constants";
import GoldButton from "./ui/GoldButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] px-5 lg:px-12 flex items-center justify-between transition-all duration-500
          ${scrolled ? "py-3 bg-bg/90 backdrop-blur-xl border-b border-white/5" : "py-4 bg-transparent"}`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 no-underline">
          <span className="text-2xl">🥇</span>
          <div>
            <span className="font-serif text-lg text-gold-light font-medium">{SITE.name}</span>
            <span className="block font-sans text-[9px] tracking-[2.5px] uppercase text-txt-3">{SITE.tagline}</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="text-[13px] text-txt-2 no-underline hover:text-gold-light transition-colors">
              {l.label}
            </a>
          ))}
          <GoldButton href={SITE.whatsapp}>Book Now</GoldButton>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="lg:hidden flex flex-col gap-[5px] p-2" aria-label="Menu">
          <span className={`block w-[22px] h-[1.5px] bg-gold-light transition-all ${open ? "rotate-45 translate-y-[6.5px]" : ""}`} />
          <span className={`block w-[22px] h-[1.5px] bg-gold-light transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-[22px] h-[1.5px] bg-gold-light transition-all ${open ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
        </button>
      </nav>

      {/* Mobile Overlay */}
      {open && (
        <div className="fixed inset-0 z-[999] bg-bg/[.97] backdrop-blur-[40px] flex flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="font-serif text-3xl font-light text-txt-2 no-underline hover:text-gold transition-colors">
              {l.label}
            </a>
          ))}
          <GoldButton href={SITE.whatsapp}>Book Now</GoldButton>
        </div>
      )}
    </>
  );
}
