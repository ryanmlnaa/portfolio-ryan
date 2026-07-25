function Skills() {
  const skills = [
    "JavaScript", "React", "Tailwind CSS", "HTML & CSS",
    "Node.js", "MySQL", "Git & GitHub", "REST API"
  ]

  return (
    <section className="py-20 px-6 bg-blue-50">
      <h2 className="text-3xl font-bold text-blue-950 text-center mb-2">
        Skills
      </h2>
      <div className="w-12 h-1 bg-blue-900 mx-auto mb-10 rounded-full"></div>

      <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-white border border-blue-100 rounded-lg py-3 px-4 text-center text-blue-900 font-medium shadow-sm"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills