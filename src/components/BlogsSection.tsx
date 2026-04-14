import { useGsapReveal } from "@/hooks/useGsapReveal";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

const blogs = [
  { img: blog1, title: "How to Manage Bakery Inventory Efficiently", excerpt: "Learn proven strategies to keep track of ingredients and reduce costs.", date: "Mar 15, 2026" },
  { img: blog2, title: "Reducing Waste in Daily Production", excerpt: "Simple changes that can save your bakery thousands every month.", date: "Mar 8, 2026" },
  { img: blog3, title: "Scaling Your Bakery with Technology", excerpt: "How modern tools help bakeries grow from one to many locations.", date: "Feb 28, 2026" },
];

export default function BlogsSection() {
  const ref = useGsapReveal();

  return (
    <section id="blogs" className="section-padding bg-background">
      <div ref={ref} className="container-narrow">
        <div className="text-center mb-12">
          <span className="gsap-reveal text-sm font-semibold tracking-widest uppercase text-warm-brown-light mb-3 block">Blog</span>
          <h2 className="gsap-reveal section-title mb-4">Latest Insights</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((b, i) => (
            <div key={i} className="gsap-reveal bg-card rounded-2xl overflow-hidden shadow-sm border border-border hover-lift">
              <div className="img-zoom aspect-[4/3]">
                <img src={b.img} alt={b.title} width={600} height={512} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <span className="text-xs text-muted-foreground">{b.date}</span>
                <h3 className="font-heading text-lg font-semibold mt-2 mb-2 text-foreground">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
