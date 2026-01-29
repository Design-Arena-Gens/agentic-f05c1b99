type Project = {
  title: string;
  category: string;
  description: string;
  gradient: string;
};

const projects: Project[] = [
  {
    title: "Atlas Commerce Suite",
    category: "E-Commerce Transformation",
    description:
      "Streamlined checkout and elevated brand presence for a global retail collective.",
    gradient: "from-[#161A1F] via-[#0F1920] to-[#05161F]",
  },
  {
    title: "Nova Fintech Platform",
    category: "Product Design & Build",
    description:
      "Responsive client dashboard with real-time analytics and AI-driven insights.",
    gradient: "from-[#1B0D16] via-[#141223] to-[#0B0F1E]",
  },
  {
    title: "Aether Mobility",
    category: "Brand & Experience",
    description:
      "Electric mobility brand launch with immersive storytelling microsite.",
    gradient: "from-[#1C160F] via-[#141414] to-[#050505]",
  },
  {
    title: "Oracle Labs",
    category: "Enterprise Web",
    description:
      "Modernized R&D hub with modular content architecture and narrative visuals.",
    gradient: "from-[#121C1F] via-[#0B1518] to-[#04090B]",
  },
];

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative mx-auto w-full max-w-6xl px-6 py-24 lg:px-8"
    >
      <div className="mb-12 flex flex-col gap-4">
        <span className="text-sm uppercase tracking-[0.4em] text-gold/80">
          Portfolio Highlights
        </span>
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Flagship engagements engineered to move the metrics that matter.
        </h2>
        <p className="max-w-2xl text-neutral-400">
          We build trusted digital ecosystems that convert first-touch curiosity
          into long-term loyalty.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group relative overflow-hidden rounded-3xl border border-white/5 bg-[#080808] shadow-[0_20px_45px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-2 hover:border-gold/50"
          >
            <div
              className={`relative h-56 w-full overflow-hidden bg-gradient-to-br ${project.gradient}`}
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-80">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.35),transparent_55%),radial-gradient(circle_at_80%_50%,rgba(212,175,55,0.2),transparent_60%)]" />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,rgba(5,5,5,0)_60%)]" />
            </div>
            <div className="flex flex-col gap-3 p-8">
              <span className="text-xs uppercase tracking-[0.35em] text-gold/70">
                {project.category}
              </span>
              <h3 className="text-2xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="text-sm text-neutral-400">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

