import Link from "next/link";

const services = [
  { icon: "insights", title: "Web Strategy", desc: "A successful digital presence starts with a clear roadmap. We align your business objectives with market opportunities.", items: ["Business Goal Alignment", "Competitor & Market Analysis", "KPI Definition & Tracking"] },
  { icon: "design_services", title: "UI/UX Design", desc: "We design intuitive interfaces that prioritize user needs while maintaining a premium aesthetic.", items: ["User-Centric Interface Layouts", "Rapid Prototyping & Wireframing", "WCAG Accessibility Compliance"] },
  { icon: "terminal", title: "System Development", desc: "Leveraging Headless CMS like Kuroco, we build scalable, high-performance web applications.", items: ["Kuroco CMS Integration", "Custom API & Backend Logic", "Enterprise-grade Scalability"] },
  { icon: "auto_graph", title: "Digital Marketing", desc: "Data-driven strategies to ensure your website performs exceptionally across search and social channels.", items: ["Technical SEO Optimization", "Strategic Content Planning", "Performance Data Analysis"] },
];

export const metadata = {
  title: "Services - Strategic Web Solutions",
  description: "Expert Solutions for your Digital Growth. We deliver high-end digital experiences through strategic planning and technology.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex mb-8 items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="material-symbols-outlined text-base">chevron_right</span>
            <span className="text-slate-900 dark:text-white">Services</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] mb-6">
              Expert Solutions for your <span className="text-primary">Digital Growth.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              We deliver high-end digital experiences through strategic planning, human-centered design, and robust technology using the Kuroco CMS ecosystem.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-background-dark/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((s) => (
              <div key={s.title} className="group p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light/30 dark:bg-slate-900/30 hover:border-primary/50 transition-all duration-300">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
                  <span className="material-symbols-outlined text-3xl">{s.icon}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{s.desc}</p>
                <ul className="space-y-3">
                  {s.items.map((i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-medium">
                      <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Our Lifecycle Process</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12">
            From the initial spark of an idea to the successful launch and beyond, we ensure every step is meticulously executed.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-background-dark font-bold px-8 py-4 rounded-xl transition-all"
          >
            Get a Quote
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </>
  );
}
