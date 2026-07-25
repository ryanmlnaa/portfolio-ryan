function Experience() {
  const items = [
    {
      title: "D3 Manajemen Informatika Informatika",
      place: "Politeknik Negeri Jember — 2023 - 2026",
    },
    {
      title: "Magang MBKM",
      place: "Polteknik Negeri Jember — Agustus 2024 - Desember 2024",
    },
    {
      title: "Magang PLN Icon Plus Bali",
      place: "Sales retail & Operational — Agustus 2025 - Desember 2025",
    },
  ]

  return (
    <section className="py-20 px-6 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 text-center mb-10">
        Education & Experience
      </h2>

      <div className="max-w-xl mx-auto space-y-6">
        {items.map((item) => (
          <div key={item.title} className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-slate-800 mt-2 shrink-0"></div>
            <div>
              <h3 className="font-semibold text-slate-800">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.place}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience