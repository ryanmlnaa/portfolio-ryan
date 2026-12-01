import { Download } from "lucide-react";

function Hero() {
  return (
    <section className="px-6 pt-28 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1.25fr_1fr] gap-14 items-center">
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-sun"></span>
            Terbuka untuk pekerjaan dan lain-lainnya.{" "}
            <span className="hidden sm:inline">Mari kita bekerja sama!</span>
          </p>

          <h1 className="rise rise-2 font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight mt-6">
            Ryan Maulana
          </h1>

          <p className="rise rise-2 mt-5 text-lg text-muted max-w-md leading-relaxed">
            Fullstack developer Fresh Graduate. Saya membangun aplikasi web dari
            tampilan sampai logika server dengan Laravel, MySQL, dan Tailwind
            CSS.
          </p>

          <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-ink text-white font-medium hover:bg-brand transition-colors"
            >
              Lihat project
            </a>
            <a
              href="/CV_ATS_RYAN MAULANA.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-ink/30 font-medium hover:border-brand hover:text-brand transition-colors"
            >
              <Download size={18} />
              Unduh CV
            </a>
          </div>
        </div>

        <div className="rise rise-3 relative mx-auto w-64 sm:w-72 md:w-full max-w-sm">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-brand"></div>
          <img
            src="/FOTO WARNA.jpg"
            alt="Foto Ryan Maulana"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top border-4 border-paper"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
