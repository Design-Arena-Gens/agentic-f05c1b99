const stats = [
  { label: "Projects Delivered", value: "160+" },
  { label: "Client Satisfaction", value: "98%" },
  { label: "Years in Operation", value: "12" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-24 lg:flex-row lg:items-center lg:px-8"
    >
      <div className="flex-1">
        <span className="text-sm uppercase tracking-[0.4em] text-gold/80">
          About Corelink
        </span>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
          Precision-built digital ecosystems for brands with bold ambitions.
        </h2>
        <p className="mt-6 text-neutral-400">
          Corelink Agency is an elite team of strategists, engineers, and
          designers united by a shared obsession with craftsmanship. We pair
          cutting-edge technology with proven conversion frameworks, delivering
          experiences that feel effortless and perform exceptionally.
        </p>
        <p className="mt-4 text-neutral-400">
          Our collaborative model embeds with your stakeholders, aligning every
          interaction with your objectives. The result is a premium web presence
          that scales with your vision and signals authority in every detail.
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-6 rounded-3xl border border-gold/20 bg-[#090909] p-10 shadow-[0_25px_50px_rgba(0,0,0,0.45)]">
        <h3 className="text-lg font-semibold uppercase tracking-[0.3em] text-gold">
          Why partners trust us
        </h3>
        <dl className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <dt className="text-sm uppercase tracking-[0.25em] text-neutral-400">
                {stat.label}
              </dt>
              <dd className="text-3xl font-semibold text-white">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-neutral-500">
          From enterprise replatforms to high-octane product launches, we
          engineer reliable systems infused with refined aesthetics.
        </p>
      </div>
    </section>
  );
}

