import { motion } from "motion/react";

const experiences = [
  {
    role: "Internal Vice President",
    organization: "Microsoft Community",
    period: "2025 - 2026",
    description: "Leading internal operations and community engagement strategies."
  },
  {
    role: "Executive Director of Events and Programs",
    organization: "Microsoft Community",
    period: "2024 - 2025",
    description: "Spearheaded the planning and execution of major tech events and educational programs."
  },
  {
    role: "Assistant Executive Director of Operations",
    organization: "Junior Philippine Computer Society (JPCS)",
    period: "2024 - 2025",
    description: "Assisted in managing organizational operations and coordinating inter-school tech initiatives."
  },
  {
    role: "Collaborator / Infrastructure Manager",
    organization: "TechTalk (PBL Group)",
    period: "Present",
    description: "Working within Project-Based Learning groups, demonstrating practical experience with shared infrastructure, including deploying applications to Proxmox servers."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience & Leadership</h2>
          <p className="text-zinc-400 max-w-2xl">My journey in leading tech communities and managing collaborative infrastructure.</p>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline dot */}
              <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[39.5px] md:-left-[38px] top-2 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <span className="text-emerald-400 font-medium">{exp.organization}</span>
              </div>
              <div className="text-sm text-zinc-500 font-mono mb-4">{exp.period}</div>
              <p className="text-zinc-400 leading-relaxed max-w-3xl">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
