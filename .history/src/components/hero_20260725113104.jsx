function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-28 h-28 rounded-full bg-blue-900 mb-6"></div>

      <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-3">
        Ryan Maulana
      </h1>

      <p className="text-lg md:text-xl text-slate-600 max-w-xl mb-8">
        Fresh Graduate Software Developer - membangun solusi digital yang efisien dan scalable
      </p>

      <div className="flex gap-4">
        <a href="#projects" className="px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition">
          Lihat Portfolio
        </a>

        <a href="/cv-ryan.pdf" download className="px-6 py-3 border border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 transition">
          Download CV
        </a>
      </div>
    </section>
  )
}

export default Hero