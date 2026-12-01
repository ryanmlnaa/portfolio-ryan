function About() {
  return (
    <section id="about" className="px-6 py-20 border-t border-line">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_2fr] gap-10">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Tentang saya</h2>

        <div className="space-y-4 text-lg text-muted leading-relaxed max-w-2xl">
          <p>
            Saya lulusan D3 Manajemen Informatika Politeknik Negeri Jember. Selama kuliah, saya mendalami
            pengembangan web dari sisi frontend dan backend: PHP dan Laravel, MySQL sebagai database, dan
            Tailwind CSS untuk tampilan yang rapi dan responsif.
          </p>
          <p>
            Sekarang saya mencari kesempatan berkembang sebagai Fullstack Developer di lingkungan kerja yang
            mendukung pembelajaran dan kolaborasi tim.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
