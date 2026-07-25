function Skills() {
  const skills = [
    "JavaScript", "React", "Tailwind CSS", "HTML & CSS",
    "Node.js", "MySQL", "Git & GitHub", "REST API"
  ]

  return (
    <section className="py-20 px-6 bg-slate-50">
      <h2 className="text-3xl font-bold text-slate-800 text-center mb-10">
        Skills
      </h2>

      <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-white border border-slate-200 rounded-lg py-3 px-4 text-center text-slate-700 font-medium"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills