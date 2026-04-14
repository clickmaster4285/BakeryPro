import { useState, useEffect } from "react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

const testimonials = [
  { name: "Sarah Ahmed", role: "Owner, Sweet Crust Bakery", text: "This system transformed how we handle daily orders. Everything is cleaner and faster now." },
  { name: "Ali Hassan", role: "Manager, The Bread House", text: "We reduced waste significantly and our staff loves how easy it is to use." },
  { name: "Fatima Khan", role: "Founder, Flour & Co.", text: "The analytics alone have paid for the system. We make smarter decisions every day." },
  { name: "Omar Raza", role: "Operations Head, Golden Crust", text: "Multi-branch management used to be a nightmare. Now it's seamless." },
];

export default function TestimonialsSection() {
  const ref = useGsapReveal();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-padding gradient-warm">
      <div ref={ref} className="container-narrow text-center">
        <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Testimonials</span>
        <h2 className="gsap-reveal section-title mb-12">What Our Clients Say</h2>
        <div className="gsap-reveal max-w-2xl mx-auto bg-card rounded-2xl p-10 shadow-md border border-border transition-all duration-500">
          <div className="text-4xl text-gold mb-6">"</div>
          <p className="text-foreground text-lg leading-relaxed mb-6 italic font-heading">{t.text}</p>
          <p className="font-semibold text-foreground">{t.name}</p>
          <p className="text-sm text-muted-foreground">{t.role}</p>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="w-2.5 h-2.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: i === current ? 'var(--color-primary)' : 'var(--color-border)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
