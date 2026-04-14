import { useGsapReveal } from "@/hooks/useGsapReveal";

const steps = [
  { num: "01", title: "Setup Your System", desc: "We configure everything for your bakery." },
  { num: "02", title: "Customize Your Workflow", desc: "Tailor the system to your processes." },
  { num: "03", title: "Start Managing Orders", desc: "Go live and handle orders seamlessly." },
  { num: "04", title: "Optimize Operations", desc: "Use analytics to grow and improve." },
];

export default function HowItWorksSection() {
  const ref = useGsapReveal();

  return (
    <section id="how-it-works" className="section-padding gradient-warm">
      <div ref={ref} className="container-narrow text-center">
        <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Process</span>
        <h2 className="gsap-reveal section-title mb-12">How It Works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="gsap-reveal flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4 shadow-md">
                <span className="text-primary-foreground font-bold text-lg">{s.num}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute" />
              )}
              <h3 className="font-heading text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
