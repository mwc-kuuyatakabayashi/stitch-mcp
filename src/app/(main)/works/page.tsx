import Image from "next/image";
import Link from "next/link";

const projects = [
  { title: "Global Tech Corp Portal", category: "Corporate Site", year: "2024", desc: "A full-scale digital transformation for a Fortune 500 company.", tags: ["#KurocoCMS", "#TailwindCSS", "#AWS"], img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVCPwNEDFiAzwEp06PYLoEDf6lFdCnVeEqZNnnmaFe0iS5uHAzvzGwfDuzkaS7eFZwy_BrnR-CVsIXYdR4VuuXEgoAAxwnhI3VxnLdzmnFkKYcAKnAg1rIgdch475cLK0wOUayOzeflWvNMwBPs6zMnXvqsAdX0X4vK_gHv0sqEGLNJwWnmYYEMnKKSnUkY9T6FQ5eFga0YmoR5CD7llYp3cKQzLclg70Z35e7uik_amvcgbz6REWTuf1BvWO1KA9TMox70DQBrKg" },
  { title: "Eco-Friendly Essentials", category: "E-commerce", year: "2023", desc: "High-converting Shopify integration with a custom Kuroco-driven backend.", tags: ["#ShopifyPlus", "#UXDesign"], img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDogNySxgKrbAcXA-yMYCZ9SWtgo9LkP8eVWvLGPQVjEmthYO1b5JsD4b8XN3GuFEMi8ZtS8ZWKeqX2EXYP71Rr9H1Ov4wSzka1_d0AXdKudXAYmtWSWLOlQOxzXs3cKVAzoHExY8BdwSggtyS7VhPzo-cD6loRQM0PXjP3u2cg9vlJGAl1q7ytLeVXuG2AORsh5mRTgvE6rxSPmbx3uy35okwmB1cwYCRldCE6wyibaFhZYJBE8hERdcHL1DDxuE0gqYtwZRLDLgk" },
  { title: "Vertex Analytics Tool", category: "System Development", year: "2024", desc: "A proprietary real-time data processing system for a leading financial institution.", tags: ["#React", "#DataVis"], img: "https://lh3.googleusercontent.com/aida-public/AB6AXuABpu6-_L6JneM3rVx6Ygofd3fyfhQJkZnsy1i9gf8JBHeSOkNGcOiXvsOzI6jRfpYN1lKg6cEyDGiP5BK5Up-nrfrJ41TFEpN9dNKKBoE62jDgYX_9r5dDRgWtCRRms8mcnVOWSSsXOg_S8gsn06eSntX24VJfO9Hvnk4td1bUvtPTUu1KWmt2UJtqhmuIiVJknFCDfJMppuHlC_JaBMbRoZCjwQbKYwWKCsdWWJZ3GAxHGfn7eDcBVzAqSmwkIaQ36nVc9FiX9lM" },
  { title: "Aura Architects", category: "Corporate Site", year: "2023", desc: "Minimalist, image-heavy portfolio site with seamless page transitions.", tags: ["#GSAP", "#HeadlessCMS"], img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUqu5E0oQxJ9jJwSUVZLWHGQQ2sfrL55oSySrn3LOjQP84nfEWih6bME-Grdw1fniawzo1AKDBcn8G-MDk7Z1BAHmw8U55R2I0dCwJHqwkXr1-ujMI96ltFRd-IpSZxZsMCdwtkl9J8YxY8pZulTFey6Ca_gs6w6hKwEqybkfiszcok-WE0qPZkbd3KG9wVK0IU4V5JktNbnCob_ulXCpCw5PMZQAnW2jrKB8K4SKQOGR9hL2Vm2UzIQxVulUn8WK3EbmPjoitkcs" },
  { title: "Urban Streetwear Identity", category: "Branding", year: "2024", desc: "Comprehensive brand strategy, visual identity, and e-commerce roadmap.", tags: ["#BrandStrategy", "#LogoDesign"], img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2n2Puw5sD3hWi4Wa5GF0RGKWSq-nZR1GaCS4pVCegJTuknVrCmOpWiykk8uK0NeJczm-33rTF6zwOKbfXy4ffuu6_XrUhP16RZM5mcCkcllEKOPzjM10mFwzYxHjcjXwGUlgssC39E-4GrojPfaU0nuhsaHe-4yT7Mds1WtpXG4xLiVNhy7QCkn-DbbAdRUDznAy0EzGMtAUj6IQy5Fjib1nQH4Q7sc_-ivgr1ZDQmofgATCM25S56pal5r1W2QLBQqhhF74zztk" },
  { title: "Zenith Wellness App", category: "UI/UX Design", year: "2023", desc: "User-centric health tracking mobile application interface.", tags: ["#AppDesign", "#Figma"], img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5AQKIIm7ZvBTcJNXkLZOapgDfj8lWpKZn25LwnlHzyQmTog_-GLAtmc_DGjGqEZ8EuCSN2VksTgXVIUT9N3rOt8Ob76_piecKC_Iq9FnohNjunUTeDkmYxqjwVRYFiGf65VmGPkjrB1D587SpxLjMkDWs5QroZe1jYbRq2uFHi3LS2WUmMe1_nJZvmkOdiBgAV-XpAOB0pwBBfkWpCquya7IL81gwVCB9NrCNtpysz3vCzGr21ZVJvOqKSopnarCfvIAxxwmf7j4" },
];

const filters = ["All Projects", "Corporate Site", "E-commerce", "Branding", "System Development", "UI/UX Design"];

export const metadata = {
  title: "Works - Portfolio Gallery",
  description: "Selected Works - A curated showcase of our latest digital transformations and strategic branding projects.",
};

export default function WorksPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-800 tracking-tight mb-4">Selected <span className="text-primary">Works</span></h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
              A curated showcase of our latest digital transformations, high-performance web solutions, and strategic branding projects powered by Kuroco CMS.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-400 uppercase tracking-widest">Powered by</span>
            <div className="h-8 w-24 bg-slate-200 dark:bg-slate-800 rounded flex items-center justify-center text-[10px] font-bold text-slate-500">KUROCO CMS</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-slate-200 dark:border-slate-800 pb-4">
        {filters.map((f, i) => (
          <button
            key={f}
            className={`px-5 py-2.5 rounded-full font-bold text-sm transition-colors ${i === 0 ? "bg-primary text-background-dark" : "hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="masonry-grid">
        {projects.map((p) => (
          <div key={p.title} className="group bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={p.img} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-sm font-bold flex items-center gap-2">View Case Study <span className="material-symbols-outlined text-sm">arrow_forward</span></span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-1 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">{p.category}</span>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{p.year}</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-[11px] font-medium text-slate-400">{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 flex flex-col items-center">
        <button className="group flex items-center gap-3 bg-slate-200 dark:bg-slate-800 hover:bg-primary transition-all px-10 py-4 rounded-full font-bold text-slate-900 dark:text-white hover:text-background-dark shadow-xl hover:shadow-primary/30">
          Load More Projects
          <span className="material-symbols-outlined transition-transform group-hover:rotate-180">expand_more</span>
        </button>
        <p className="mt-6 text-slate-400 text-sm font-medium">Showing 6 of 42 cases</p>
      </div>
    </div>
  );
}
