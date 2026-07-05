import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { projects } from "@/data/portfolio";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32 bg-dark-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-gold/30 to-transparent" />

      <div className="container">
        <div ref={ref} className="text-center mb-16">
          <span
            className={`inline-block text-amber-gold text-sm font-medium tracking-wider uppercase mb-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            我的作品
          </span>
          <h2
            className={`font-display text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            精选<span className="text-gradient">项目</span>
          </h2>
          <p
            className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            以下是我参与开发的部分项目，展示了我的技术能力和设计理念
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative bg-dark-800/50 border border-dark-700 rounded-2xl overflow-hidden card-glow hover:border-amber-gold/30 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredIndex === index ? "scale-110" : "scale-100"
                  }`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent transition-opacity duration-500 ${
                    hoveredIndex === index ? "opacity-90" : "opacity-60"
                  }`}
                />

                <div
                  className={`absolute inset-0 flex items-center justify-center gap-4 transition-all duration-500 ${
                    hoveredIndex === index
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center bg-amber-gold text-dark-950 rounded-full hover:bg-amber-glow transition-colors duration-300 hover:scale-110"
                    aria-label="查看项目"
                  >
                    <ExternalLink size={20} />
                  </a>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center bg-dark-700 text-white rounded-full hover:bg-dark-600 transition-colors duration-300 hover:scale-110"
                      aria-label="GitHub 仓库"
                    >
                      <Github size={20} />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display text-xl font-semibold text-white group-hover:text-amber-gold transition-colors duration-300">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={20}
                    className={`text-gray-500 group-hover:text-amber-gold transition-all duration-300 flex-shrink-0 ${
                      hoveredIndex === index
                        ? "opacity-100 -translate-y-0.5 translate-x-0.5"
                        : "opacity-0"
                    }`}
                  />
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-dark-700/50 text-amber-gold/80 rounded-full border border-dark-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
