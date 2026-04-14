import { useGsapReveal } from "@/hooks/useGsapReveal";
import aboutImg from "@/assets/about.jpg";

export default function AboutSection() {
  const ref = useGsapReveal();

  return (
    <section id="about" className="section-padding gradient-warm">
      <div ref={ref} className="container-narrow grid md:grid-cols-2 gap-12 items-center">
        <div className="gsap-reveal img-zoom rounded-2xl overflow-hidden shadow-lg">
          <img src={aboutImg} alt="Our team" width={800} height={600} loading="lazy" className="w-full h-auto object-cover" />
        </div>
        <div className="gsap-reveal">
          <span className="text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Who We Are</span>
          <h2 className="section-title mb-6">Building Software That Matters</h2>
          <p className="section-subtitle mb-4">
            Clickmasters is a passionate team of developers with one vision — building meaningful software that solves real business problems.
          </p>
          <p className="section-subtitle mb-6">
            We specialize in custom POS systems, cloud integrations, and enterprise platforms — empowering bakeries with technology that drives performance and long-term success.
          </p>
          <a href="#contact" className="btn-primary">Get in Touch</a>
        </div>
      </div>
    </section>
  );
}
