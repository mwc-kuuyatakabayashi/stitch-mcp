import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us - Corporate Profile",
  description: "Shaping the Digital Future with world-class design and Kuroco CMS technology.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 to-background-dark/40 z-10" />
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNiClRp6ATFWQQeHhSISH3wXqOGDWZyaIYkDeS22CYa83eOobRhko8UG0xsDId4OIk8LW-G9yabYoSuse50IJlIV7uMTcBWIgxAf78eAwccKM0i2gEwI6SZh-cNdWU2vKToHy7obQYK-apWViIqWQYIQcrQu8bGf71gUFOSWHS9xAJYSc6uDIvt0gdR0ybygnnY-cnilDj9b0FW-aznqMBsqraxzUXpLq7RZYq2hOgxlMldZJGcMTxVBDXvTT90fL7e6NKYRYQht0"
            alt="Corporate Office"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-20 text-center px-6 max-w-4xl">
          <span className="inline-block px-4 py-1.5 mb-6 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-bold uppercase tracking-widest">About Us</span>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Shaping the <span className="text-primary">Digital</span> Future
          </h1>
          <p className="text-lg md:text-xl text-slate-200 font-medium max-w-2xl mx-auto">
            We combine world-class design with Kuroco CMS technology to deliver exceptional digital experiences that drive growth.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto" id="philosophy">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-black mb-6">Our Philosophy</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              We believe that great digital experiences are born from the perfect alignment of strategy, creativity, and technology. Our mission is to help businesses thrive in the digital age by delivering solutions that are not only visually stunning but also strategically sound and technically robust.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              With Kuroco CMS at the core of our technology stack, we build flexible, scalable systems that grow with your business.
            </p>
          </div>
          <div className="space-y-8">
            <div className="p-6 rounded-xl bg-background-light dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <h3 className="text-primary font-bold mb-2">Vision</h3>
              <p className="text-slate-600 dark:text-slate-400">To be the leading digital partner for ambitious brands worldwide.</p>
            </div>
            <div className="p-6 rounded-xl bg-background-light dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <h3 className="text-primary font-bold mb-2">Mission</h3>
              <p className="text-slate-600 dark:text-slate-400">Empowering businesses through innovative web solutions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-background-light dark:bg-slate-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black mb-12 text-center">Company Overview</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse">
              <tbody>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <td className="p-4 font-bold text-slate-600 dark:text-slate-400 w-1/3">Company Name</td>
                  <td className="p-4">MODERN WEB Production Agency</td>
                </tr>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Established</td>
                  <td className="p-4">2020</td>
                </tr>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Location</td>
                  <td className="p-4">Shibuya-ku, Tokyo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Services</td>
                  <td className="p-4">Web Strategy, UI/UX Design, System Development, Digital Marketing</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-background-dark font-bold px-8 py-4 rounded-xl transition-all">
              Get a Quote
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
