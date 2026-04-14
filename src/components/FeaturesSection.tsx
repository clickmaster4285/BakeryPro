import { useGsapReveal } from "@/hooks/useGsapReveal";

const features = [
  { icon: "📦", title: "Order & Billing", desc: "Streamline orders and generate invoices effortlessly." },
  { icon: "📊", title: "Inventory Tracking", desc: "Monitor stock levels and reduce ingredient waste." },
  { icon: "🍰", title: "Daily Production", desc: "Plan and track daily baking schedules with ease." },
  { icon: "📈", title: "Sales Analytics", desc: "Real-time insights into revenue and performance." },
  { icon: "🏪", title: "Multi-Branch", desc: "Manage multiple locations from a single dashboard." },
];

export default function FeaturesSection() {
  const ref = useGsapReveal();

  return (
    <section id="features" className="section-padding bg-background">
      <div ref={ref} className="container-narrow text-center">
        <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Features</span>
        <h2 className="gsap-reveal section-title mb-4">Everything You Need</h2>
        <p className="gsap-reveal section-subtitle mx-auto mb-12">Powerful tools designed specifically for bakery operations.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="gsap-reveal bg-card rounded-2xl p-8 shadow-sm border border-border hover-lift text-left">
              <span className="text-3xl mb-4 block">{f.icon}</span>
              <h3 className="font-heading text-lg font-semibold mb-2 text-foreground">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
