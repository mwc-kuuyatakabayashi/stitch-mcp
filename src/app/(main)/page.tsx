import Image from "next/image";
import Link from "next/link";

const works = [
  {
    title: "グローバル金融企業のコーポレートサイト刷新",
    desc: "Kuroco CMSを利用した多言語対応と基幹システム連携",
    tags: ["Corporate", "Strategy"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEARnhBJH5WrQDTO6mjGRJTHxnMnCyRK6B8xYQr3UATwnaRvnQCT93Bz8nRuPMlWAnDdNMDkhqVnpxangaTqwXu8c91WAaw2M4A1SNMLzjfp_oitVOYgA8Wi_o1DdlU2xeyO7lLLDAnWgY2ktyUoL9ga3KELP7Iv4dyePpeVsQTQa9LUi9QIteGUNBV8L-_-qNX-FBqq5L2928EsRrv2zk-BYYNICceXpjC86eoNfDQXHVKdEQY84ORLmod1JeF3S0kAWZw5VgCCY",
  },
  {
    title: "次世代ライフスタイルブランドのEC構築",
    desc: "ヘッドレスコマースによる独自のUX/UIデザイン",
    tags: ["E-Commerce", "Creative"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8YeBBdq9iTt4Aig4PVIo7elYU5aPbkZ7xmnXFgkyo-2H-PR-h5scOuaE8qeefCb07NyP2uxUAtv8VsLCw2KNOT2ubx3M8pBOYUoRY_SKHRujiwKndB74_swBZKf19f22Cn4Kzp6bS4SPFv1kez0oa2kJnQ-ifQtgr1w9MOPszdT8xaOhE6ZPnhmn-vkawyj_V3CIVTHJ5am91NpttIc2O6-m5oodttGCB8w5cnsc0L2nsPq55XOdrNshzMl2FuD3cVz7iIWzmz9A",
  },
  {
    title: "社内情報共有プラットフォームの開発",
    desc: "リアルタイムなデータ同期を実現するWebアプリケーション",
    tags: ["System", "Technology"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAf8askqUTZMGFkVqd29MvGxIYRbFpe0Sw3xorjVkS7s3gGNEzVrlm1IUTh3GoqoA6Rw2DyczP9AYezR-TxP3oaHchFVn4CCj8U4SNegBT7cz0_g9xhOdzUKQKP0uE3yfj1c8_7wtoK61O4Yhdfc3x4t1swak47aPgcJj-777ZKxN-Ezi-YZtnvPvxUBofDmxBg-urQg96abO-OWyh7KtCcPA9yrbT8TKwMNoIJVw0Yfxi3sIsVBPGW8S8dUp3ZqqDdyhFqRXje57Q",
  },
];

const news = [
  { date: "2023.10.24", tag: "Press Release", title: "Kuroco CMSの公式パートナーとして認定されました" },
  { date: "2023.10.12", tag: "Information", title: "新プロジェクト「Lifestyle Brand EC」の制作実績を公開しました" },
  { date: "2023.09.28", tag: "Event", title: "テックカンファレンス「Web Design 2024」での登壇が決定" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 hero-gradient z-10" />
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEndwY7vbvywlzUqWRJ2R5ZVVxOYhc_vnPQYcIEzHhwNs2vBhvCfMV_T4GhqAZ88aUlX4QBiduH8lZfRE7U3dlTFHHNyU_EqFbiOZ9nqUhMzNNlwenzXHeMkRLYftevCehHAwTwbpDcwTeVyyB0lHAlkhydW3ARbyBp1z4QoRYU6-ap90CMY3z7Xk-6DzQ_lU77M4AHOJMVUlO5FcMe8fmCHJdnJIfq39HV3Ba2x5dQXccS0Img70G8B-wEZ7W4LeeeXXrF27IB4M"
            alt="Modern office interior"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-20 max-w-5xl px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold tracking-widest uppercase mb-6">
            Web Production Agency
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-8 tracking-tight">
            戦略と技術で、
            <br />
            <span className="text-primary">デジタルの未来</span>
            をデザインする。
          </h2>
          <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            We combine strategy, creativity, and technology to deliver high-performance web experiences powered by Kuroco CMS.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/works"
              className="bg-primary text-background-dark font-extrabold px-10 py-4 rounded-lg text-lg hover:scale-105 transition-transform text-center"
            >
              View Projects
            </Link>
            <Link
              href="/services"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold px-10 py-4 rounded-lg text-lg hover:bg-white/20 transition-all text-center"
            >
              Our Services
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <span className="material-symbols-outlined text-white text-3xl">keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h3 className="text-primary font-bold tracking-[0.2em] uppercase mb-4 text-sm">Services</h3>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">
                ビジネスの成長を加速させる
                <br />
                多角的なアプローチ
              </h2>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-md">
              戦略の立案から、最新のテクノロジーを用いた実装、そして運用まで、ワンストップでサポートします。
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "lightbulb", title: "Strategy", desc: "市場分析に基づいたビジネスゴールへのロードマップを策定。", items: ["Market Analysis", "Business Consulting", "Brand Identity"] },
              { icon: "palette", title: "Creative", desc: "ユーザー体験を中心に据えたデザインで、ブランドの本質を形にします。", items: ["UI/UX Design", "Art Direction", "Content Production"] },
              { icon: "code", title: "Technology", desc: "Kuroco CMSをはじめとするヘッドレスCMSの実装。", items: ["Kuroco Integration", "System Development", "Headless CMS"] },
            ].map((s) => (
              <div key={s.title} className="group p-10 rounded-xl bg-background-light dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 hover:border-primary/50 transition-all duration-300">
                <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-primary text-3xl group-hover:text-background-dark transition-colors">{s.icon}</span>
                </div>
                <h4 className="text-2xl font-bold mb-4">{s.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                <ul className="mt-6 space-y-3 text-sm font-bold text-slate-500">
                  {s.items.map((i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="size-1.5 bg-primary rounded-full" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Works */}
      <section className="py-24 px-6 bg-background-light dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h3 className="text-primary font-bold tracking-[0.2em] uppercase mb-4 text-sm">Selected Works</h3>
              <h2 className="text-4xl font-black">プロジェクト事例</h2>
            </div>
            <Link href="/works" className="hidden md:flex items-center gap-2 font-bold text-sm hover:text-primary transition-colors">
              View All Case Studies <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {works.map((w) => (
              <Link key={w.title} href="/works" className="group relative overflow-hidden rounded-xl bg-white dark:bg-slate-900 shadow-sm block">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <Image src={w.img} alt={w.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">{w.tags[0]}</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary">{w.tags[1]}</span>
                  </div>
                  <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{w.title}</h4>
                  <p className="text-sm text-slate-500 mt-2">{w.desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center md:hidden">
            <Link href="/works" className="w-full border border-slate-300 dark:border-slate-700 font-bold py-4 rounded-lg flex items-center justify-center gap-2">
              View All Case Studies <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-24 px-6 bg-white dark:bg-background-dark">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-primary font-bold tracking-[0.2em] uppercase mb-4 text-sm">News</h3>
            <h2 className="text-3xl font-black">最新情報</h2>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {news.map((n) => (
              <Link key={n.title} href="/news" className="group py-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-10 hover:bg-slate-50 dark:hover:bg-slate-900/50 px-4 -mx-4 rounded-lg transition-colors">
                <span className="text-slate-400 font-bold text-sm tabular-nums">{n.date}</span>
                <span className="w-fit px-3 py-1 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">{n.tag}</span>
                <h4 className="text-lg font-bold flex-1 group-hover:text-primary transition-colors">{n.title}</h4>
                <span className="material-symbols-outlined text-slate-300 group-hover:translate-x-1 transition-transform">chevron_right</span>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/news" className="text-sm font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors">
              View More News
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-background-dark -z-10">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,#13c8ec_1px,transparent_0)] bg-[length:40px_40px]" />
        </div>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
            あなたのビジネスの可能性を、
            <br />
            デジタルの力で最大化しませんか？
          </h2>
          <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">
            プロジェクトのご相談、お見積りのご依頼など、お気軽にお問い合わせください。
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/contact"
              className="group w-full sm:w-auto bg-primary text-background-dark font-black px-12 py-5 rounded-xl text-xl hover:shadow-[0_0_30px_-5px_#13c8ec] transition-all flex items-center justify-center gap-3"
            >
              Contact Us
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">send</span>
            </Link>
            <div className="text-white text-left">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Call Us Directly</p>
              <p className="text-2xl font-black">03-1234-5678</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
