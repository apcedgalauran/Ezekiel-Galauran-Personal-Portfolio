import { motion } from "motion/react";
import { Speaker, Gamepad2, Network } from "lucide-react";

const hobbies = [
  {
    title: "DIY Audio",
    description: "Building custom subwoofer enclosures and tuning audio systems for optimal acoustics.",
    icon: <Speaker className="w-8 h-8 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
  },
  {
    title: "Sim Racing",
    description: "Competitive driving in Assetto Corsa with custom hardware setups and telemetry analysis.",
    icon: <Gamepad2 className="w-8 h-8 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
  },
  {
    title: "Home Lab",
    description: "Configuring PC hardware, networking, and managing personal servers for self-hosted services.",
    icon: <Network className="w-8 h-8 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
  }
];

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Off-Screen</h2>
          <p className="text-zinc-400 max-w-2xl">What I do when I'm not writing code or configuring servers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-all hover:-translate-y-1"
            >
              <div className="mb-6">
                {hobby.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{hobby.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {hobby.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
