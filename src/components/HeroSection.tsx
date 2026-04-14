import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";

const slides = [hero1, hero2, hero3, hero4];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const textRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {slides.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={src}
            alt={`Bakery slide ${i + 1}`}
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
            {...(i === 0 ? {} : { loading: "lazy" as const })}
          />
        </div>
      ))}

      <div ref={overlayRef} className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

      <div ref={textRef} className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6" style={{ color: '#fff' }}>
          Freshly Made. Perfectly Managed.
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-10 font-light" style={{ color: 'rgba(255,255,255,0.9)' }}>
          A modern system designed to simplify operations for bakeries and pastry shops.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="btn-primary text-base !px-10 !py-4">
            Book a Demo
          </a>
          <a href="#features" className="btn-outline !border-white/60 !text-white hover:!bg-white/20 text-base !px-10 !py-4">
            Explore Features
          </a>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="w-2.5 h-2.5 rounded-full transition-all duration-300"
            style={{
              backgroundColor: i === current ? '#fff' : 'rgba(255,255,255,0.4)',
              transform: i === current ? 'scale(1.3)' : 'scale(1)',
            }}
          />
        ))}
      </div>
    </section>
  );
}
