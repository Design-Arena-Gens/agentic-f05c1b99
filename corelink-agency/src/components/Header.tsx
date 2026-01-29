"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "bg-black/70 backdrop-blur supports-[backdrop-filter]:bg-black/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 lg:px-8">
        <Link href="#home" aria-label="Corelink Agency">
          <Image
            src="/logo.svg"
            alt="Corelink Agency logo"
            width={160}
            height={36}
            priority
          />
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium tracking-wide text-neutral-200 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative pb-1 transition-colors duration-200 hover:text-white"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-gradient-to-r from-gold/60 via-gold to-gold/80 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden rounded-full border border-gold/60 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-black md:inline-flex"
        >
          Let&apos;s Talk
        </a>
        <button
          type="button"
          className="inline-flex h-11 w-11 flex-col items-center justify-center rounded-full border border-white/10 text-white transition hover:border-gold/60 hover:text-gold md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span
            className={`block h-0.5 w-5 transform bg-current transition-all duration-300 ${
              mobileOpen ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-current transition-all duration-300 ${
              mobileOpen ? "opacity-0" : "mt-1.5"
            }`}
          />
          <span
            className={`block h-0.5 w-5 transform bg-current transition-all duration-300 ${
              mobileOpen ? "-translate-y-1.5 -rotate-45" : "mt-1.5"
            }`}
          />
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden">
          <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
          <nav className="fixed inset-x-4 top-24 z-50 flex flex-col gap-4 rounded-3xl border border-gold/20 bg-[#090909] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-transparent px-4 py-3 text-sm font-medium text-neutral-200 transition hover:border-gold/40 hover:text-white"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-gold px-6 py-3 text-center text-sm font-semibold uppercase tracking-[0.3em] text-black transition hover:bg-gold-light"
              onClick={() => setMobileOpen(false)}
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
