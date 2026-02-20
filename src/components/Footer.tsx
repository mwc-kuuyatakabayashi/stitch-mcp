import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background-light dark:bg-slate-950 pt-20 pb-10 border-t border-slate-200 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-8 bg-primary flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-background-dark text-lg font-bold">
                  rocket_launch
                </span>
              </div>
              <h2 className="text-lg font-extrabold tracking-tight">
                MODERN<span className="text-primary">WEB</span>
              </h2>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              戦略・クリエイティブ・テクノロジーを軸に、企業のデジタル変革を支援するウェブプロダクション。
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
              >
                <span className="material-symbols-outlined text-xl">language</span>
              </a>
              <a
                href="#"
                className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
              >
                <span className="material-symbols-outlined text-xl">share</span>
              </a>
            </div>
          </div>
          <div>
            <h5 className="font-bold text-sm mb-6 uppercase tracking-widest text-slate-400">
              Navigation
            </h5>
            <ul className="space-y-4 text-sm font-bold">
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/works" className="hover:text-primary transition-colors">
                  Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Agency
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-primary transition-colors">
                  News Feed
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-sm mb-6 uppercase tracking-widest text-slate-400">
              Information
            </h5>
            <ul className="space-y-4 text-sm font-bold">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Recruit
                </a>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  Company Profile
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-sm mb-6 uppercase tracking-widest text-slate-400">
              Location
            </h5>
            <p className="text-sm text-slate-500 leading-relaxed font-bold">
              〒150-0000
              <br />
              東京都渋谷区某所 1-2-3
              <br />
              Digital Square Building 8F
            </p>
            <div className="mt-4 flex items-center gap-2 text-primary text-sm font-bold">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <a href="#" className="hover:underline">
                View on Map
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-slate-200 dark:border-slate-900 gap-4">
          <p className="text-xs text-slate-500 font-bold">
            © 2023 MODERN WEB PRODUCTION AGENCY. All rights reserved.
          </p>
          <div className="flex gap-8">
            <span className="text-[10px] font-black tracking-widest uppercase text-slate-400 flex items-center gap-2">
              Powered by <span className="text-slate-800 dark:text-white">Kuroco</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
