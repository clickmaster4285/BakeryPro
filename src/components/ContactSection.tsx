import { useState } from "react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

export default function ContactSection() {
  const ref = useGsapReveal();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll get back to you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding gradient-warm">
      <div ref={ref} className="container-narrow">
        <div className="text-center mb-12">
          <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Contact Us</span>
          <h2 className="gsap-reveal section-title mb-4">Let's Get Started</h2>
          <p className="gsap-reveal section-subtitle mx-auto">Ready to transform your bakery? Reach out and we'll set up a demo.</p>
        </div>
        <div className="gsap-reveal grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {(["name", "email", "phone"] as const).map((field) => (
              <input
                key={field}
                type={field === "email" ? "email" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                required={field !== "phone"}
                className="w-full rounded-xl border border-border bg-card px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
              />
            ))}
            <textarea
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              rows={4}
              className="w-full rounded-xl border border-border bg-card px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow resize-none"
            />
            <button type="submit" className="btn-primary w-full">Send Message</button>
          </form>
          <div className="flex flex-col justify-center gap-6">
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-1">📍 Address</h4>
              <p className="text-muted-foreground text-sm">Main PWD Rd, Islamabad</p>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-1">✉️ Email</h4>
              <a href="mailto:marketing@clickmasters.pk" className="text-primary text-sm hover:underline">marketing@clickmasters.pk</a>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-1">📞 Phone</h4>
              <a href="tel:03325394285" className="text-primary text-sm hover:underline">0332-5394285</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
