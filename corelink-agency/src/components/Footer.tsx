import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "Behance", href: "https://www.behance.net" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-4">
          <Image
            src="/logo.svg"
            alt="Corelink Agency"
            width={160}
            height={36}
            className="opacity-90"
          />
          <p className="max-w-sm text-sm text-neutral-400">
            Premium web development studio crafting high-conversion experiences
            for brands ready to lead.
          </p>
        </div>
        <div className="flex flex-col gap-6 text-sm uppercase tracking-[0.3em] text-neutral-400 sm:flex-row sm:gap-12">
          <div className="flex flex-col gap-3">
            <span className="text-xs text-neutral-500">Quick Links</span>
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-xs text-neutral-500">Connect</span>
            {socials.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-6 text-xs uppercase tracking-[0.3em] text-neutral-600 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
          <span>© {new Date().getFullYear()} Corelink Agency. All rights reserved.</span>
          <span>Crafted in-house · Future-ready</span>
        </div>
      </div>
    </footer>
  );
}

