"use client";

import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
      <div className="mb-16">
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">Project Inquiry</h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl">
          Ready to elevate your digital presence? Fill out the form below, and our specialized team will get back to you within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <div className="bg-white dark:bg-slate-900 p-8 lg:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-[0_4px_20px_-2px_rgba(19,200,236,0.08)]">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Full Name <span className="text-primary">*</span></label>
                  <input className="w-full px-4 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="John Doe" required type="text" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address <span className="text-primary">*</span></label>
                  <input className="w-full px-4 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="john@company.com" required type="email" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Company Name</label>
                  <input className="w-full px-4 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="Company Inc." type="text" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Inquiry Type <span className="text-primary">*</span></label>
                  <div className="relative">
                    <select className="w-full appearance-none px-4 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none pr-10" required>
                      <option value="" disabled>Select service type</option>
                      <option value="web-dev">Web Development</option>
                      <option value="ui-ux">UI/UX Design</option>
                      <option value="maintenance">Maintenance & Support</option>
                      <option value="consulting">Digital Strategy Consulting</option>
                      <option value="other">Other</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Project Details <span className="text-primary">*</span></label>
                <textarea className="w-full px-4 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none resize-none" placeholder="Briefly describe your project goals, timeline, and any specific requirements..." required rows={6} />
              </div>
              <div className="flex items-start gap-3 py-2">
                <input className="size-5 rounded border-slate-300 text-primary focus:ring-primary transition-all cursor-pointer" id="privacy" required type="checkbox" />
                <label className="text-sm text-slate-600 dark:text-slate-400 cursor-pointer" htmlFor="privacy">
                  I agree to the <Link href="#" className="text-primary font-semibold underline underline-offset-4 hover:text-primary/80">Privacy Policy</Link> and consent to the processing of my data.
                </label>
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full md:w-auto min-w-[200px] flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-slate-900 px-8 py-4 rounded-xl text-base font-bold transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-primary/20">
                  <span>Send Inquiry</span>
                  <span className="material-symbols-outlined text-xl">send</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-slate-900 text-white p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Phone Number</p>
                  <p className="text-lg font-semibold">+81 (0) 3-5468-XXXX</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Business Hours</p>
                  <p className="text-base font-medium">Mon-Fri: 10:00 - 19:00 JST</p>
                  <p className="text-slate-500 text-sm italic">Closed on Weekends & Holidays</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Global HQ</p>
                  <p className="text-base font-medium leading-relaxed">
                    Shibuya Scramble Square 39F,<br />
                    2-24-12 Shibuya, Tokyo 150-0002
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
