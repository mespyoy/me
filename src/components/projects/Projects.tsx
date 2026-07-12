import { ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { projects } from "@/data/projects";
import { Link } from "react-router-dom";

export default function Projects() {
  const ref = useScrollAnimation();

  return (
    <section id="projects" className="py-24 md:py-32" ref={ref}>
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <p className="text-amber-400 text-sm tracking-widest uppercase mb-4 reveal">
              精选作品
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-paper-100 reveal">
              近期项目
            </h2>
          </div>
          <p className="text-paper-300 max-w-md reveal">
            每个项目都是独特的挑战与成长。这里精选了一些我最引以为豪的作品。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              className={`group reveal ${
                index % 3 === 0 ? "md:col-span-2" : ""
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <article className="relative rounded-2xl overflow-hidden bg-ink-900 border border-ink-800 hover:border-ink-700 transition-all duration-500 group-hover:-translate-y-1">
                <div
                  className={`relative overflow-hidden ${
                    index % 3 === 0 ? "aspect-[21/9]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs text-amber-400 tracking-wider uppercase">
                      {project.category}
                    </span>
                    <span className="text-ink-600">·</span>
                    <span className="text-xs text-paper-300">{project.year}</span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl text-paper-100 mb-3 group-hover:text-amber-400 transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-paper-300 mb-5 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs bg-ink-800 text-paper-300 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center text-sm text-amber-400 font-medium">
                    <span>查看详情</span>
                    <ArrowUpRight
                      size={16}
                      className="ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
