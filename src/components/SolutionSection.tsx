import { useGsapReveal } from "@/hooks/useGsapReveal";
import solutionImg from "@/assets/solution.jpg";

export default function SolutionSection() {
  const ref = useGsapReveal();

  return (
    <section className="section-padding gradient-warm">
      <div ref={ref} className="container-narrow grid md:grid-cols-2 gap-12 items-center">
        <div className="gsap-reveal order-2 md:order-1">
          <span className="text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">The Solution</span>
          <h2 className="section-title mb-6">Bring Simplicity to Every Bake</h2>
          <p className="section-subtitle mb-4">
            Our system puts your orders, baking flow, and sales analytics into one clean, easy-to-use platform.
          </p>
          <p className="section-subtitle mb-6">
            Focus on clarity, ease, and organization — so you can spend more time baking and less time managing.
          </p>
          <a href="#contact" className="btn-primary">See It in Action</a>
        </div>
        <div className="gsap-reveal order-1 md:order-2 img-zoom rounded-2xl overflow-hidden shadow-lg">
          <img src={solutionImg} alt="Bakery management dashboard" width={1200} height={800} loading="lazy" className="w-full h-auto object-cover" />
        </div>
      </div>
    </section>
  );
}
