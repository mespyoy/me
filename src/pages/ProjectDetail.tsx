import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Calendar, Briefcase, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-paper-100 mb-4">
            项目未找到
          </h1>
          <Link
            to="/"
            className="text-amber-400 hover:underline inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="pt-24 pb-20">
      <div className="container">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-paper-300 hover:text-amber-400 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          返回作品列表
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-3 py-1 text-xs bg-amber-400/10 text-amber-400 rounded-full">
              {project.category}
            </span>
            <div className="flex items-center gap-2 text-sm text-paper-300">
              <Calendar size={14} />
              {project.year}
            </div>
            <div className="flex items-center gap-2 text-sm text-paper-300">
              <Briefcase size={14} />
              {project.role}
            </div>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-paper-100 mb-6 leading-tight">
            {project.title}
          </h1>

          <p className="text-xl text-paper-300 leading-relaxed">
            {project.description}
          </p>
          </div>

          <div className="rounded-2xl overflow-hidden mb-12 aspect-[21/9] bg-ink-800">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {project.results.map((result) => (
              <div
                key={result.label}
                className="p-6 bg-ink-900/50 rounded-xl border border-ink-800"
              >
                <p className="font-display text-3xl text-amber-400 mb-1">
                  {result.value}
                </p>
                <p className="text-sm text-paper-300">{result.label}</p>
              </div>
            ))}
          </div>

          <div className="mb-12">
            <h2 className="font-display text-2xl text-paper-100 mb-4">项目概述</h2>
            <p className="text-paper-300 leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-display text-2xl text-paper-100 mb-4">技术栈</h2>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 text-sm bg-ink-800 text-paper-200 rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-paper-100 text-ink-950 rounded-full font-medium hover:bg-amber-400 transition-colors"
            >
              访问项目
              <ExternalLink size={16} />
            </a>
          )}
        </div>

        <div className="mt-20 pt-12 border-t border-ink-800">
          <h2 className="font-display text-2xl text-paper-100 mb-8">其他项目</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects
              .filter((p) => p.id !== project.id)
              .slice(0, 2)
              .map((p) => (
                <Link
                  key={p.id}
                  to={`/project/${p.id}`}
                  className="group flex gap-4 p-4 rounded-xl bg-ink-900/30 border border-ink-800 hover:border-ink-700 transition-all hover:-translate-y-0.5"
                >
                  <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-ink-800">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg text-paper-100 group-hover:text-amber-400 transition-colors truncate">
                      {p.title}
                    </h3>
                    <p className="text-sm text-paper-300 mt-1 line-clamp-2">
                      {p.description}
                    </p>
                    <div className="flex items-center gap-1 text-sm text-amber-400 mt-2">
                      <span>查看</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </main>
  );
}
