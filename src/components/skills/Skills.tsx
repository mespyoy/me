import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { skills, skillCategories } from "@/data/skills";
import { Code2, Server, Palette, Wrench } from "lucide-react";

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  design: Palette,
  tools: Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const ref = useScrollAnimation();

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 md:py-32 bg-ink-900/50" ref={ref}>
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-amber-400 text-sm tracking-widest uppercase mb-4 reveal">
            技能专长
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-paper-100 mb-6 reveal">
            我的技术栈
          </h2>
          <p className="text-paper-300 reveal">
            多年的项目实践中，我积累了从前端到后端、从设计到部署的全栈能力。
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === "all"
                ? "bg-amber-400 text-ink-950"
                : "bg-ink-800 text-paper-300 hover:bg-ink-700 hover:text-paper-100"
            }`}
          >
            全部
          </button>
          {skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.key];
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === cat.key
                    ? "bg-amber-400 text-ink-950"
                    : "bg-ink-800 text-paper-300 hover:bg-ink-700 hover:text-paper-100"
                }`}
              >
                <Icon size={14} />
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 max-w-4xl mx-auto">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="reveal"
              style={{ transitionDelay: `${index * 0.05}s` }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-paper-100 font-medium">{skill.name}</span>
                <span className="text-sm text-paper-300">{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-ink-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
