import Link from "next/link";

const categories = [
  { href: "#", label: "All Posts", icon: "apps" },
  { href: "#", label: "Press Release", icon: "campaign" },
  { href: "#", label: "Technical", icon: "code" },
  { href: "#", label: "Events", icon: "event" },
];

const posts = [
  { date: "2023.10.24", tag: "Press Release", title: "Kuroco CMSの公式パートナーとして認定されました" },
  { date: "2023.10.12", tag: "Information", title: "新プロジェクト「Lifestyle Brand EC」の制作実績を公開しました" },
  { date: "2023.09.28", tag: "Event", title: "テックカンファレンス「Web Design 2024」での登壇が決定" },
  { date: "2023.09.15", tag: "Technical", title: "Kuroco CMSの新機能「コンテンツバージョニング」の活用事例" },
  { date: "2023.09.01", tag: "Press Release", title: "株式会社〇〇様のコーポレートサイトをリニューアルしました" },
];

export const metadata = {
  title: "News - Updates and Insights",
  description: "Stay updated with our latest corporate announcements, technical deep-dives, and upcoming industry seminars.",
};

export default function NewsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-6 py-10">
      <nav className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-slate-900 dark:text-slate-100">News & Insights</span>
      </nav>

      <div className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">News & Insights</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          Stay updated with our latest corporate announcements, technical deep-dives, and upcoming industry seminars managed via Kuroco CMS.
        </p>
      </div>

      <div className="flex flex-col gap-10 lg:flex-row">
        <aside className="w-full lg:w-72 shrink-0 space-y-8">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">Categories</h3>
            <nav className="flex flex-col gap-2">
              {categories.map((c) => (
                <a key={c.label} href={c.href} className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-2.5 text-sm font-bold text-primary transition-all">
                  <span className="material-symbols-outlined text-lg">{c.icon}</span>
                  {c.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="flex-1 space-y-6">
          {posts.map((p) => (
            <Link
              key={p.title}
              href="#"
              className="group py-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-10 hover:bg-slate-50 dark:hover:bg-slate-900/50 px-4 -mx-4 rounded-lg transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0"
            >
              <span className="text-slate-400 font-bold text-sm tabular-nums">{p.date}</span>
              <span className="w-fit px-3 py-1 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">{p.tag}</span>
              <h4 className="text-lg font-bold flex-1 group-hover:text-primary transition-colors">{p.title}</h4>
              <span className="material-symbols-outlined text-slate-300 group-hover:translate-x-1 transition-transform">chevron_right</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
