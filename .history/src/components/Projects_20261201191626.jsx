import { Building2, ClipboardList, Package } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'Sistem Informasi Manajemen Perumahan Green View',
    description:
      'Sistem berbasis web untuk mengelola administrasi dan meningkatkan layanan bagi penghuni perumahan, mencakup pengelolaan data warga, iuran, dan pengaduan secara terpusat.',
    tech: ['PHP', 'Laravel', 'MySQL'],
    icon: Building2,
    demo: '',
    github: 'https://github.com/ryanmlnaa/project-ta',
  },
  {
    title: 'Sistem Informasi Monitoring Pelaporan Aktivitas',
    description:
      'Sistem berbasis web untuk memantau dan mencatat pelaporan aktivitas kerja karyawan secara real-time, dikembangkan selama magang di PLN Icon Plus Bali & Nusa Tenggara.',
    tech: ['PHP', 'Laravel', 'JavaScript', 'MySQL'],
    icon: ClipboardList,
    demo: '',
    github: 'https://github.com/bayughazali/magang-pj',
  },
    {
    title: 'Sistem Informasi Manajemen Material Green View',
    description:
      'Sistem berbasis web untuk mengelola data dan stok material pada proyek perumahan Green View secara terpusat.',
    tech: ['PHP', 'JavaScript', 'MySQL'],
    icon: Package,
    demo: '',
    github: 'https://github.com/ryanmlnaa/materialgreenview',
  },
]

function Projects() {
  return (
    <section id="projects" className="px-6 py-20 border-t border-line">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map(({ icon: Icon, ...project }) => (
            <article key={project.title} className="flex flex-col bg-white border border-line rounded-2xl overflow-hidden">
              <div className="h-36 bg-brand-deep flex items-center justify-center">
                <Icon size={56} strokeWidth={1.5} className="text-sun" aria-hidden="true" />
              </div>

              <div className="flex flex-col flex-1 p-6">
                <h3 className="font-display text-xl font-bold leading-snug">{project.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{project.description}</p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-md bg-paper px-2 py-1 text-xs font-medium text-brand-deep">{t}</li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex gap-5 text-sm font-semibold">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="text-brand hover:underline">Lihat demo</a>
                  )}
                  <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand hover:underline">
                    <FaGithub aria-hidden="true" /> Kode di GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
