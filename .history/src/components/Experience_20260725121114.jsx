import FadeIn from './FadeIn'

function Experience() {
  const items = [
    {
      title: "D3 Manajemen Informatika",
      place: "Politeknik Negeri Jember — 2023 - 2026",
    },
    {
      title: "Magang Semester 3 MBKM",
      place: "Kampus TEFA Politeknik Negeri Jember — Agustus 2024 - Desember 2024",
    },
    {
      title: "Magang Semester 5 PLN Icon Plus Bali & Nusa Tenggara",
      place: "PLN Icon Plus Bali & Nusa Tenggara — Agustus 2025 - Desember 2025",
    },
  ]

  return (
    <section id="experience" className="py-20 px-6 bg-blue-950">
      <FadeIn>
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Education & Experience
        </h2>
        <div className="w-12 h-1 bg-blue-400 mx-auto mb-10 rounded-full"></div>

        <div className="max-w-xl mx-auto space-y-4">
          {items.map((item) => (
            <div key={item.title} className="flex gap-4 bg-blue-900 p-4 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-blue-300 mt-2 shrink-0"></div>
              <div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-blue-300">{item.place}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}

export default Experience