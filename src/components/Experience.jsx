const items = [
  {
    period: 'Agustus - Desember 2025',
    title: 'Magang Semester 5',
    place: 'PLN Icon Plus Bali & Nusa Tenggara',
    note: 'Mengembangkan sistem informasi monitoring pelaporan aktivitas kerja karyawan.',
  },
  {
    period: 'Agustus - Desember 2024',
    title: 'Magang Semester 3 MBKM',
    place: 'Kampus TEFA Politeknik Negeri Jember',
  },
  {
    period: '2023 - 2026',
    title: 'D3 Manajemen Informatika',
    place: 'Politeknik Negeri Jember',
  },
]

function Experience() {
  return (
    <section id="experience" className="px-6 py-20 border-t border-line">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-12">Pendidikan & pengalaman</h2>

        <ol className="relative ml-2 max-w-2xl border-l-2 border-line space-y-10">
          {items.map((item) => (
            <li key={item.title} className="relative pl-8">
              <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-brand ring-4 ring-paper"></span>
              <p className="text-sm font-semibold text-brand">{item.period}</p>
              <h3 className="font-display text-xl font-bold mt-1">{item.title}</h3>
              <p className="text-muted">{item.place}</p>
              {item.note && <p className="mt-2 text-sm text-muted leading-relaxed">{item.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
