import { useGsapReveal } from "@/hooks/useGsapReveal";
import caseImg from "@/assets/case-study.jpg";

export default function CaseStudiesSection() {
  const ref = useGsapReveal();

  return (
    <section className="section-padding bg-background">
      <div ref={ref} className="container-narrow">
        <div className="text-center mb-12">
          <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Case Studies</span>
          <h2 className="gsap-reveal section-title mb-4">Real Results, Real Bakeries</h2>
        </div>
        <div className="gsap-reveal bg-card rounded-2xl overflow-hidden shadow-lg border border-border grid md:grid-cols-2">
          <div className="img-zoom">
            <img src={caseImg} alt="Bakery case study" width={800} height={600} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="text-gold font-semibold text-sm mb-2">Success Story</span>
            <h3 className="font-heading text-2xl font-bold mb-4 text-foreground">Reduced Ingredient Waste by 25%</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              A mid-sized bakery in Islamabad implemented our inventory tracking system and saw a 25% reduction in ingredient waste within the first three months, saving thousands in monthly costs.
            </p>
            <div className="flex gap-8">
              <div>
                <span className="text-3xl font-bold text-primary">25%</span>
                <p className="text-sm text-muted-foreground">Less Waste</p>
              </div>
              <div>
                <span className="text-3xl font-bold text-primary">40%</span>
                <p className="text-sm text-muted-foreground">Faster Orders</p>
              </div>
              <div>
                <span className="text-3xl font-bold text-primary">3x</span>
                <p className="text-sm text-muted-foreground">ROI in 6 Months</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
