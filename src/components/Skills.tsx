import { motion } from "motion/react";
import { Code2, Cloud, Shield, Cpu } from "lucide-react";

const skillCategories = [
  {
    title: "Web Development",
    icon: <Code2 className="w-6 h-6 text-emerald-400" />,
    skills: ["Next.js 15", "TypeScript", "Django 4.2", "React", "Tailwind CSS"]
  },
  {
    title: "Infrastructure & Cloud",
    icon: <Cloud className="w-6 h-6 text-emerald-400" />,
    skills: ["Azure", "Vercel", "Supabase", "PostgreSQL/pgvector", "Railway", "CI/CD Pipelines"]
  },
  {
    title: "Specializations",
    icon: <Shield className="w-6 h-6 text-emerald-400" />,
    skills: ["Cybersecurity", "Audit-First System Design", "LLM Integration (RAG)"]
  },
  {
    title: "Embedded & Hardware",
    icon: <Cpu className="w-6 h-6 text-emerald-400" />,
    skills: ["Arduino", "C/C++", "Hardware Interfacing"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Arsenal</h2>
          <p className="text-zinc-400 max-w-2xl">Tools and technologies I use to build secure, scalable, and high-performance systems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-black/50 border border-white/5 text-sm text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
