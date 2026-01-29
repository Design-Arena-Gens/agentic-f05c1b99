export function Contact() {
  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-5xl rounded-[40px] border border-gold/25 bg-[#080808] px-6 py-20 shadow-[0_30px_80px_rgba(0,0,0,0.55)] lg:px-16"
    >
      <div className="absolute inset-0 -z-10 rounded-[40px] border border-gold/10 opacity-60 blur-3xl" />
      <div className="mb-10 flex flex-col gap-4 text-center">
        <span className="text-sm uppercase tracking-[0.4em] text-gold">
          Start Your Project
        </span>
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Tell us about the experience you want to create.
        </h2>
        <p className="text-neutral-400">
          Share a few details and we&apos;ll orchestrate a discovery call within
          24 hours.
        </p>
      </div>
      <form
        className="grid gap-6 md:grid-cols-2"
        action="https://formspree.io/f/xwkwzznz"
        method="POST"
      >
        <div className="flex flex-col gap-2 md:col-span-1">
          <label htmlFor="name" className="text-sm text-neutral-300">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Jane Smith"
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white transition focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-1">
          <label htmlFor="email" className="text-sm text-neutral-300">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@brand.com"
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white transition focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-1">
          <label htmlFor="company" className="text-sm text-neutral-300">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Corelink Holdings"
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white transition focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="projectDetails" className="text-sm text-neutral-300">
            Project Details
          </label>
          <textarea
            id="projectDetails"
            name="projectDetails"
            required
            rows={5}
            placeholder="Share your goals, timeline, and any links we should review."
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white transition focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full rounded-full bg-gold px-10 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-black transition hover:bg-gold-light"
          >
            Submit Inquiry
          </button>
        </div>
      </form>
    </section>
  );
}

