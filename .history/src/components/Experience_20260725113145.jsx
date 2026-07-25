function Experience() {
  const items = [
    {
      title: "S1 Teknik Informatika",
      place: "Nama Universitas — 2021 - 2025",
    },
    {
      title: "Magang Frontend Developer",
      place: "Nama Perusahaan — 2024",
    },
    {
      title: "Anggota Organisasi/UKM",
      place: "Nama Organisasi — 2022 - 2024",
    },
  ]

  return (
    <section className="py-20 px-6 bg-blue-50">
      <h2 className="text-3xl font-bold text-blue-950 text-center mb-2">
        Education & Experience
      </h2>
      <div className="w-12 h-1 bg-blue-900 mx-auto mb-10 rounded-full"></div>

      <div className="max-w-xl mx-auto space-y-6">
        {items.map((item) => (
          <div key={item.title} className="flex gap-4 bg-white p-4 rounded-lg border border-blue-100">
            <div className="w-2 h-2 rounded-full bg-blue-900 mt-2 shrink-0"></div>
            <div>
              <h3 className="font-semibold text-blue-950">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.place}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience