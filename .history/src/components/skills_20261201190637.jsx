import { FaPhp, FaHtml5, FaJs, FaReact, FaGitAlt } from "react-icons/fa";
import { SiLaravel, SiMysql, SiTailwindcss, SiVite } from "react-icons/si";

const groups = [
  {
    title: "Backend",
    items: [
      { name: "PHP", icon: FaPhp },
      { name: "Laravel", icon: SiLaravel },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "HTML & CSS", icon: FaHtml5 },
      { name: "JavaScript", icon: FaJs },
      { name: "React", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git & GitHub", icon: FaGitAlt },
      { name: "Vite", icon: SiVite },
      { name: "cPanel", icon: SiCpanel },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="px-6 py-20 border-t border-line">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-lg font-semibold mb-4">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium"
                  >
                    <Icon className="text-brand" size={16} aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
