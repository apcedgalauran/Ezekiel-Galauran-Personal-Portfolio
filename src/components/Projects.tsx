import { motion } from "motion/react";
import { ExternalLink, Github, Code2 } from "lucide-react";

const projects = [
  {
    title: "Dorotheo Dental Clinic Management System",
    role: "Primary Full-Stack Developer",
    description: "End-to-end development of a comprehensive clinic management system. Features a HIPAA-compliant, audit-first data layer and a Google Gemini AI chatbot utilizing hybrid retrieval-augmented generation (RAG) with pgvector.",
    tech: ["Next.js 15 App Router", "Django 4.2 REST API", "Azure App Service", "Vercel", "Supabase (PostgreSQL)"],
    link: "#",
    github: "#"
  },
  {
    title: "ChessBot Arena",
    role: "Hardware/Software Engineer",
    description: "An interactive chess experience integrating a physical Arduino interface with Stockfish AI analysis, bridging the gap between embedded hardware and advanced software algorithms.",
    tech: ["Arduino", "C/C++", "Stockfish AI", "Serial Communication"],
    link: "#",
    github: "#"
  },
  {
    title: "Technician's Time Log App",
    role: "Product & Development",
    description: "A streamlined application for tracking technician hours. The project emphasizes strong planning and requirements-gathering skills, starting from a detailed Product Requirements Document (PRD).",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    link: "#",
    github: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-zinc-400 max-w-2xl">A selection of my recent work, from complex enterprise systems to hardware integrations.</p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 h-full flex flex-col justify-center">
                  <div className="text-emerald-400 text-sm font-medium mb-2">{project.role}</div>
                  <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                  <p className="text-zinc-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 mt-auto">
                    <a href={project.github} className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
                      <Github className="w-4 h-4" /> Code
                    </a>
                    <a href={project.link} className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="aspect-[4/3] rounded-3xl bg-zinc-900 border border-white/10 overflow-hidden relative group-hover:border-white/20 transition-colors">
                  {/* Placeholder for project image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center">
                    <Code2 className="w-16 h-16 text-zinc-700" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
