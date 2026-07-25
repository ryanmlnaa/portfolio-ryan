function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-blue-950">
      <img
        src="/foto-profil.jpg"
        alt="Foto Ryan Maulana"
        className="w-36 h-36 rounded-full object-cover object-top mb-6 border-4 border-white shadow-xl"
        />

      <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
        Ryan Maulana
        </h1>

        <p className="text-lg md:text-xl text-blue-200 max-w-xl mb-8">
        Fresh Graduate Fullstack Developer - membangun aplikasi web dari sisi tampilan hingga logika server
        </p>

      <div className="flex gap-4">
        <a href="#projects" className="px-6 py-3 bg-white text-blue-950 rounded-lg hover:bg-blue-100 transition font-medium">
          Lihat Portfolio
        </a>

        <a href="/cv-ryan.pdf" download className="px-6 py-3 border border-white text-white rounded-lg hover:bg-blue-900 transition">
          Download CV
        </a>
      </div>
    </section>
  )
}

export default Hero