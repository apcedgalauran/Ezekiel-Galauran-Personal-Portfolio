import { Github, Linkedin, Mail, FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-zinc-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-zinc-400 text-sm">
          © {new Date().getFullYear()} Ezekiel. All rights reserved.
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <Github className="w-4 h-4" /> GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a href="mailto:ezegalauran@gmail.com" className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <Mail className="w-4 h-4" /> Email
          </a>
          <a href="/resume.pdf" target="_blank" className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-2 text-sm font-medium ml-4">
            <FileText className="w-4 h-4" /> Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
