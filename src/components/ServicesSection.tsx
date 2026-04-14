import { useGsapReveal } from "@/hooks/useGsapReveal";

const services = [
  { icon: "⚙️", title: "Bakery System Setup", desc: "Complete installation and configuration tailored to your bakery." },
  { icon: "🔧", title: "Custom Workflows", desc: "Workflows designed around your specific baking processes." },
  { icon: "☁️", title: "Cloud Integrations", desc: "Connect with existing tools and scale seamlessly." },
  { icon: "🛡️", title: "Ongoing Support", desc: "Dedicated support to keep your operations running smoothly." },
];

export default function ServicesSection() {
  const ref = useGsapReveal();

  return (
    <section id="services" className="section-padding gradient-warm">
      <div ref={ref} className="container-narrow text-center">
        <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Our Services</span>
        <h2 className="gsap-reveal section-title mb-4">How We Help</h2>
        <p className="gsap-reveal section-subtitle mx-auto mb-12">End-to-end solutions for your bakery's digital transformation.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div key={i} className="gsap-reveal bg-card rounded-2xl p-8 shadow-sm border border-border hover-lift text-center">
              <span className="text-3xl mb-4 block">{s.icon}</span>
              <h3 className="font-heading text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
