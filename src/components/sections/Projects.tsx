import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Grid3X3 } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { useInView } from "@/hooks/useInView";

const categories = [
  { id: "all", label: "全部" },
  { id: "web", label: "Web 开发" },
  { id: "mobile", label: "移动端" },
  { id: "design", label: "设计" },
] as const;

type Category = (typeof categories)[number]["id"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const { ref, isInView } = useInView<HTMLDivElement>();

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative bg-dark-900/30">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <span className="text-primary-400 font-mono text-sm tracking-wider">
            // 02. 作品展示
          </span>
          <h2 className="section-heading font-display mt-3 mb-4">
            精选<span className="text-gradient">项目作品</span>
          </h2>
          <p className="text-dark-400 text-lg">
            这里是我最近完成的一些项目，每一个都倾注了心血与创意
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary-500 text-dark-950 shadow-lg shadow-primary-500/25"
                  : "bg-dark-800/50 text-dark-400 hover:text-dark-200 border border-dark-700/50 hover:border-dark-600"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Grid3X3 className="w-12 h-12 text-dark-600 mx-auto mb-4" />
            <p className="text-dark-500">该分类下暂无项目</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: Project;
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative glass-card rounded-2xl overflow-hidden glow-border"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-primary-500 text-dark-950 flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-primary-500/30"
              aria-label="查看项目"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-dark-800/90 text-dark-100 flex items-center justify-center hover:bg-dark-700 hover:scale-110 transition-all border border-dark-600"
              aria-label="查看源码"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-display font-semibold text-dark-100 mb-2 group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-dark-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
