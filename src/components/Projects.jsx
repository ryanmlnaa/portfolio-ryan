import FadeIn from './FadeIn'

function Projects() {
  const projects = [
    {
    title: "Sistem Informasi Manajemen Perumahan Green View",
    description: "Sistem berbasis web untuk mengelola administrasi dan meningkatkan layanan bagi penghuni perumahan, mencakup pengelolaan data warga, iuran, dan pengaduan secara terpusat.",
    tech: "PHP, Laravel, MySQL",
    demo: "#",
    github: "https://github.com/ryanmlnaa/project-ta",
    },
    {
    title: "Sistem Informasi Monitoring Pelaporan Aktivitas",
    description: "Sistem berbasis web untuk memantau dan mencatat pelaporan aktivitas kerja karyawan secara real-time, dikembangkan selama program magang di PLN Icon Plus Bali & Nusa Tenggara.",
    tech: "PHP, Laravel, JavaScript, MySQL",
    demo: "#",
    github: "https://github.com/bayughazali/magang-pj",
    },
    // {
    //   title: "Nama Project 3 (Skripsi)",
    //   description: "Deskripsi singkat tentang masalah yang diselesaikan project ini.",
    //   tech: "React, Firebase",
    //   demo: "#",
    //   github: "#",
    // },
  ]

  return (
    <section id="projects" className="py-20 px-6 bg-blue-50">
      <FadeIn>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-950 text-center mb-2">
            Portfolio & Projects
          </h2>
          <div className="w-12 h-1 bg-blue-900 mx-auto mb-10 rounded-full"></div>

          <div className="flex flex-wrap justify-center gap-6">
            {projects.map((project) => (
                <div
                key={project.title}
                className="w-full sm:w-80 bg-white border border-blue-100 rounded-xl overflow-hidden hover:shadow-lg transition"
                >
                <div className="h-40 bg-blue-900"></div>

                <div className="p-5">
                  <h3 className="font-bold text-blue-950 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">
                    {project.description}
                  </p>
                  <p className="text-xs text-blue-700 mb-4">
                    {project.tech}
                  </p>

                  <div className="flex gap-3 text-sm">
                    <a href={project.demo} className="text-blue-900 font-medium hover:underline">
                      Demo
                    </a>
                    <a href={project.github} className="text-blue-900 font-medium hover:underline">
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  )
}

export default Projects