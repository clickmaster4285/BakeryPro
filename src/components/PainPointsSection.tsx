import { useGsapReveal } from "@/hooks/useGsapReveal";

const pains = [
  { icon: "⏱️", text: "Manual order tracking slowing you down?" },
  { icon: "🗑️", text: "Too much waste from poor inventory planning?" },
  { icon: "🧑‍🤝‍🧑", text: "Long lines during busy hours?" },
  { icon: "📋", text: "Hard to manage daily production?" },
];

export default function PainPointsSection() {
  const ref = useGsapReveal();

  return (
    <section className="section-padding bg-background">
      <div ref={ref} className="container-narrow text-center">
        <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Common Challenges</span>
        <h2 className="gsap-reveal section-title mb-4">Sound Familiar?</h2>
        <p className="gsap-reveal section-subtitle mx-auto mb-12">Every bakery faces these daily hurdles. You're not alone.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pains.map((p, i) => (
            <div key={i} className="gsap-reveal bg-card rounded-2xl p-8 shadow-sm border border-border hover-lift text-center">
              <span className="text-4xl mb-4 block">{p.icon}</span>
              <p className="font-medium text-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
