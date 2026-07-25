import FadeIn from './FadeIn'

function About() {
  return (
    <section id="about" className="py-20 px-6 bg-blue-50">
      <FadeIn>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-950 mb-2">
            Tentang Saya
          </h2>
          <div className="w-12 h-1 bg-blue-900 mx-auto mb-8 rounded-full"></div>

          <p className="text-slate-600 leading-relaxed mb-4">
            Saya adalah lulusan baru Teknologi Informasi dari Politeknik Negeri Jember. Selama masa kuliah,
            saya fokus mendalami pengembangan web dari sisi Frontend & backend menggunakan PHP dan Laravel, dipadukan
            dengan MySQL sebagai database, serta Tailwind CSS untuk membangun tampilan yang rapi dan responsif.
          </p>

          <p className="text-slate-600 leading-relaxed">
            Saat ini saya sedang mencari kesempatan untuk berkembang sebagai Fullstack Developer di
            lingkungan kerja yang mendukung pembelajaran dan kolaborasi tim.
          </p>
        </div>
      </FadeIn>
    </section>
  )
}

export default About