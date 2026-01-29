import Link from "next/link";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-pattern bg-[length:24px_24px] opacity-20" />
        <div className="absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-10 px-6 py-32 text-left lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-black/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-gold/80 backdrop-blur">
          Corelink Agency
        </span>
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl lg:text-7xl">
          Corelink Agency — We Build Digital Experiences That Convert.
        </h1>
        <p className="max-w-2xl text-lg text-neutral-300 md:text-xl">
          We partner with visionary brands to craft premium web platforms,
          engineered for performance, elegance, and measurable growth. From
          concept through launch, we architect experiences that inspire trust
          and drive conversions.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-black shadow-glow transition-transform hover:-translate-y-0.5 hover:shadow-[0_0_45px_rgba(212,175,55,0.55)]"
          >
            Get a Free Consultation
          </Link>
          <Link
            href="#portfolio"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-gold transition hover:bg-gold/10"
          >
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}

