import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.18),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.12),transparent_60%)]" />
      <Header />
      <main className="relative mt-24 flex flex-col gap-12">
        <Hero />
        <section className="mx-auto w-full max-w-6xl px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-3xl border border-gold/15 bg-[#090909]/80 px-6 py-10 shadow-[0_25px_60px_rgba(0,0,0,0.5)] md:grid-cols-[1.4fr_auto] md:px-12">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-gold/80">
                Trusted by global innovators
              </p>
              <p className="mt-4 text-lg text-neutral-300">
                We partner with enterprise leaders and funded startups redefining
                their categories with digital excellence.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-neutral-500 [&>span]:text-xs [&>span]:uppercase [&>span]:tracking-[0.35em]">
              <span>Atlas</span>
              <span>Nova Labs</span>
              <span>Aether</span>
              <span>Oracle</span>
            </div>
          </div>
        </section>
        <Services />
        <Portfolio />
        <About />
        <Testimonials />
        <div className="relative px-6 lg:px-8">
          <div className="absolute inset-x-12 -top-10 h-48 rounded-full bg-gold/20 blur-3xl" />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
