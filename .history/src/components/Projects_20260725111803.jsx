function Projects() {
  const projects = [
    {
      title: "Nama Project 1",
      description: "Deskripsi singkat tentang masalah yang diselesaikan project ini.",
      tech: "React, Tailwind, Node.js",
      demo: "#",
      github: "#",
    },
    {
      title: "Nama Project 2",
      description: "Deskripsi singkat tentang masalah yang diselesaikan project ini.",
      tech: "JavaScript, MySQL",
      demo: "#",
      github: "#",
    },
    {
      title: "Nama Project 3 (Skripsi)",
      description: "Deskripsi singkat tentang masalah yang diselesaikan project ini.",
      tech: "React, Firebase",
      demo: "#",
      github: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 text-center mb-10">
        Portfolio & Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition"
          >
            <div className="h-40 bg-slate-200"></div>

            <div className="p-5">
              <h3 className="font-bold text-slate-800 mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-slate-600 mb-3">
                {project.description}
              </p>
              <p className="text-xs text-slate-500 mb-4">
                {project.tech}
              </p>

              <div className="flex gap-3 text-sm">
                <a href={project.demo} className="text-slate-800 font-medium hover:underline">
                  Demo
                </a>
                <a href={project.github} className="text-slate-800 font-medium hover:underline">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects