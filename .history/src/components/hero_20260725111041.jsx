function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-slate-50">
      <div className="w-28 h-28 rounded-full bg-slate-300 mb-6"></div>

      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-3">
        Ryan Maulana
      </h1>

      <p className="text-lg md:text-xl text-slate-600 max-w-xl mb-8">
        Fresh Graduate Software Developer — membangun solusi digital yang efisien dan scalable
      </p>

      <div className="flex gap-4">
        
          href="#projects"
          className="px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition"
        >
          Lihat Portfolio
        </a>
        
          href="/cv-ryan.pdf"
          download
          className="px-6 py-3 border border-slate-800 text-slate-800 rounded-lg hover:bg-slate-100 transition"
        >
          Download CV
        </a>
      </div>
    </section>
  )
}

export default Hero