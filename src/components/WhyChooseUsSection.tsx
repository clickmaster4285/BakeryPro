import { useGsapReveal } from "@/hooks/useGsapReveal";

const reasons = [
  { icon: "🎯", text: "Designed for modern bakeries" },
  { icon: "✨", text: "Simple, clean, and reliable" },
  { icon: "♻️", text: "Helps reduce waste & improve efficiency" },
  { icon: "🚀", text: "Built for growing businesses" },
];

export default function WhyChooseUsSection() {
  const ref = useGsapReveal();

  return (
    <section className="section-padding bg-background">
      <div ref={ref} className="container-narrow text-center">
        <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Why Choose Us</span>
        <h2 className="gsap-reveal section-title mb-12">What Sets Us Apart</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r, i) => (
            <div key={i} className="gsap-reveal flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gold-light flex items-center justify-center text-3xl mb-4 shadow-sm">
                {r.icon}
              </div>
              <p className="font-heading font-semibold text-foreground text-center">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
