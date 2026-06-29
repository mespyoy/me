import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group relative glass-card overflow-hidden transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <a
            href={project.link}
            className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center text-dark-900 hover:scale-110 transition-transform shadow-gold-glow"
            aria-label="查看项目"
          >
            <ExternalLink size={20} />
          </a>
          {project.github && (
            <a
              href={project.github}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
          )}
        </div>

        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-dark-900/80 backdrop-blur-sm text-gold-400 border border-gold-500/30">
            项目 #{String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-white mb-2 group-hover:text-gold-400 transition-colors duration-300 flex items-center gap-2">
          {project.title}
          <ArrowUpRight
            size={18}
            className="opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0 text-gold-400"
          />
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs rounded-full bg-dark-700/50 text-gray-400 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-gradient transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  );
}

export default function Projects() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 md:py-32 relative bg-dark-800/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4 block">
            精选作品
          </span>
          <h2 className="section-title mb-4">项目展示</h2>
          <p className="section-subtitle mx-auto text-balance">
            精心打造的每一个项目，都是对卓越的追求
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2"
          >
            查看更多项目
            <Github size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
