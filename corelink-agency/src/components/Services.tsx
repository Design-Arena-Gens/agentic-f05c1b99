import { ReactNode } from "react";

type Service = {
  title: string;
  description: string;
  icon: ReactNode;
};

const services: Service[] = [
  {
    title: "Web Design",
    description:
      "Immersive, conversion-centered interfaces designed to fuel trust and elevate your brand.",
    icon: (
      <svg
        className="h-10 w-10 text-gold"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="6"
          y="8"
          width="36"
          height="28"
          rx="4"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M6 16h36"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="14" cy="12" r="1.5" fill="currentColor" />
        <circle cx="20" cy="12" r="1.5" fill="currentColor" />
        <circle cx="26" cy="12" r="1.5" fill="currentColor" />
        <path
          d="M14 24h20M14 30h12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Web Development",
    description:
      "Robust engineering with Next.js, modern frameworks, and rigorous QA to ensure reliability.",
    icon: (
      <svg
        className="h-10 w-10 text-gold"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="6"
          y="8"
          width="36"
          height="28"
          rx="4"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M16 20l6 4-6 4M32 28l-6-4 6-4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 34h4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "E-Commerce Solutions",
    description:
      "High-performing storefronts with optimized funnels, custom integrations, and analytics.",
    icon: (
      <svg
        className="h-10 w-10 text-gold"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10 12h32l-3 20H14l-4-20z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 40a2 2 0 11-.001-4.001A2 2 0 0118 40zm16 0a2 2 0 11-.001-4.001A2 2 0 0134 40z"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M10 12l-2-6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M20 22h14"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Branding & UI/UX",
    description:
      "Signature identity systems and research-led UX that align your brand vision with user goals.",
    icon: (
      <svg
        className="h-10 w-10 text-gold"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="24"
          cy="18"
          r="10"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M12 40c2.5-6 7-10 12-10s9.5 4 12 10"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M20 18h8M20 14h4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative mx-auto w-full max-w-6xl px-6 py-28 lg:px-8"
    >
      <div className="mb-12 flex flex-col gap-4">
        <span className="text-sm uppercase tracking-[0.4em] text-gold/80">
          Our Expertise
        </span>
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Full-spectrum digital experiences engineered to convert.
        </h2>
        <p className="max-w-2xl text-neutral-400">
          Every engagement combines meticulous strategy, elevated aesthetic, and
          measurable business outcomes.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="group relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-[#0B0B0B] via-[#080808] to-[#050505] p-8 shadow-[0_25px_60px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-2 hover:border-gold/50"
          >
            <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="absolute -right-16 top-[-60px] h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
            </div>
            <div className="mb-6">{service.icon}</div>
            <h3 className="mb-3 text-2xl font-semibold text-white">
              {service.title}
            </h3>
            <p className="text-neutral-400">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

