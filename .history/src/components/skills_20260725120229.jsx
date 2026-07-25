import FadeIn from './FadeIn'

function Skills() {
  const skills = [
    "PHP", "Laravel", "MySQL", "Tailwind CSS",
    "HTML & CSS", "JavaScript", "Web Programming", "Git & GitHub"
  ]

  return (
    <section id="skills" className="py-20 px-6 bg-blue-950">
      <FadeIn>
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Skills
        </h2>
        <div className="w-12 h-1 bg-blue-400 mx-auto mb-10 rounded-full"></div>

        <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-blue-900 border border-blue-800 rounded-lg py-3 px-4 text-center text-blue-100 font-medium"
            >
              {skill}
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}

export default Skills