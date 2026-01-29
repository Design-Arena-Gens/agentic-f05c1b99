type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Corelink elevated our digital presence beyond expectations. The conversion lift was immediate and sustained.",
    name: "Maya Chen",
    role: "Chief Growth Officer, Nova Fintech",
  },
  {
    quote:
      "The team understood our brand DNA instantly and delivered a product that mirrors the sophistication of our offerings.",
    name: "Julian Arnett",
    role: "Founder, Aether Mobility",
  },
  {
    quote:
      "We trusted Corelink with a mission-critical relaunch. Their strategic rigor and delivery speed were unmatched.",
    name: "Isabel Ortega",
    role: "VP Digital, Atlas Collective",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative mx-auto w-full max-w-6xl px-6 py-24 lg:px-8"
    >
      <div className="mb-12 flex flex-col gap-4">
        <span className="text-sm uppercase tracking-[0.4em] text-gold/80">
          Client Testimonials
        </span>
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Trusted by high-growth teams leading their categories.
        </h2>
        <p className="max-w-2xl text-neutral-400">
          Our clients experience lasting partnerships and measurable returns on
          every engagement.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.name}
            className="group relative flex h-full flex-col gap-6 rounded-3xl border border-gold/20 bg-[#090909] p-8 transition-transform duration-300 hover:-translate-y-2 hover:border-gold/50"
          >
            <span className="text-4xl text-gold">“</span>
            <blockquote className="text-neutral-300">
              {testimonial.quote}
            </blockquote>
            <figcaption className="mt-auto">
              <p className="text-sm font-semibold text-white">
                {testimonial.name}
              </p>
              <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
                {testimonial.role}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

