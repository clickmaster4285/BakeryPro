import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Send, Clock, Navigation, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { useGsapReveal } from "@/hooks/useGsapReveal";

gsap.registerPlugin(ScrollTrigger);

// Location data
const LOCATION = {
  fullAddress:
    "Paris Shopping Mall, 4th floor, Main PWD Rd, PWD Housing Society Sector A, Islamabad, Punjab 45700, Pakistan",
};

const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  LOCATION.fullAddress
)}&output=embed`;

export default function ContactSection() {
  const ref = useGsapReveal();
  const btnRef = useRef<HTMLButtonElement>(null);
  
  // Form state
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    message: "" 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // GSAP animation
  useEffect(() => {
    if (!ref?.current) return;
    gsap.fromTo(ref.current.querySelectorAll(".gsap-reveal"), { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 75%" },
    });
  }, [ref]);

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Button animation
    if (btnRef.current) {
      gsap.fromTo(btnRef.current, { scale: 1 }, { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1 });
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          phone: form.phone,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully!");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Please try again or email marketing@clickmasters.pk");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding gradient-warm">
      <div ref={ref} className="container-narrow">
        <div className="text-center mb-12">
          <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">
            Contact Us
          </span>
          <h2 className="gsap-reveal section-title mb-4">
            Let's Get Started
          </h2>
          <p className="gsap-reveal section-subtitle mx-auto">
            Ready to transform your bakery? Reach out and we'll set up a demo.
          </p>
        </div>

        <div className="gsap-reveal grid md:grid-cols-2 gap-12 ">
          {/* Form Section */}
       <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6 rounded-xl border-2 border-border bg-card/50">
  <div className="flex gap-2 items-center mb-2 pb-2 border-b border-border">
    <MessageSquare className="w-5 h-5 text-primary" />
    <h3 className="font-heading font-semibold text-foreground">Send us a message</h3>
  </div>
  
  {/* Name and Email Row */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {/* Name Field */}
    <div className="flex flex-col gap-1.5">
      <label htmlFor="name" className="text-sm font-medium text-foreground">
        Full Name <span className="text-primary">*</span>
      </label>
      <input
        id="name"
        type="text"
        placeholder="John Doe"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
        className="w-full rounded-lg border-2 border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
      />
    </div>
    
    {/* Email Field */}
    <div className="flex flex-col gap-1.5">
      <label htmlFor="email" className="text-sm font-medium text-foreground">
        Email Address <span className="text-primary">*</span>
      </label>
      <input
        id="email"
        type="email"
        placeholder="you@example.com"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
        className="w-full rounded-lg border-2 border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
      />
    </div>
  </div>
  
  {/* Phone Field */}
  <div className="flex flex-col gap-1.5">
    <label htmlFor="phone" className="text-sm font-medium text-foreground">
      Phone Number <span className="text-muted-foreground text-xs">(Optional)</span>
    </label>
    <input
      id="phone"
      type="tel"
      placeholder="+92 XXX XXXXXXX"
      value={form.phone}
      onChange={(e) => setForm({ ...form, phone: e.target.value })}
      className="w-full rounded-lg border-2 border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
    />
  </div>
  
  {/* Message Field */}
  <div className="flex flex-col gap-1.5">
    <label htmlFor="message" className="text-sm font-medium text-foreground">
      Your Message <span className="text-primary">*</span>
    </label>
    <textarea
      id="message"
      placeholder="Tell us about your bakery and requirements..."
      value={form.message}
      onChange={(e) => setForm({ ...form, message: e.target.value })}
      required
      rows={4}
      className="w-full rounded-lg border-2 border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 resize-none"
    />
  </div>
  
  {/* Submit Button */}
  <button 
    ref={btnRef} 
    type="submit" 
    disabled={isSubmitting}
    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-70 mt-2"
  >
    <Send className="w-4 h-4" /> 
    {isSubmitting ? "Sending Message..." : "Send Message"}
  </button>
</form>

          {/* Info Cards + Map Section */}
          <div className="flex flex-col gap-6">
            {/* Contact Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Address Card */}
              <div className="rounded-xl border border-border bg-card p-4 flex gap-3 hover:shadow-lg transition-shadow">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading font-semibold text-sm">Address</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Paris Shopping Mall, 4th floor, Main PWD Rd, Islamabad. Pakistan
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="rounded-xl border border-border bg-card p-4 flex gap-3 hover:shadow-lg transition-shadow">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading font-semibold text-sm">Email</p>
                  <p className="text-xs text-muted-foreground mt-1">marketing@clickmasters.pk</p>
                  <p className="text-xs text-muted-foreground">info@clickmasters.pk</p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="rounded-xl border border-border bg-card p-4 flex gap-3 hover:shadow-lg transition-shadow">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading font-semibold text-sm">Phone</p>
                  <p className="text-xs text-muted-foreground mt-1">+92 333-1116842</p>
                  <p className="text-xs text-muted-foreground">+92 332-5394285</p>
                </div>
              </div>

              {/* Hours Card */}
              <div className="rounded-xl border border-border bg-card p-4 flex gap-3 hover:shadow-lg transition-shadow">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading font-semibold text-sm">Hours</p>
                  <p className="text-xs text-muted-foreground mt-1">Mon - Sat: 9AM - 6PM</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-border h-64">
              <iframe
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Location"
                className="w-full h-full"
              />
            </div>

            {/* Directions Link */}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                LOCATION.fullAddress
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary text-sm hover:underline w-fit"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}