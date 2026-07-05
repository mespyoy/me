import { useState, useMemo } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { skills } from "@/data/portfolio";
import { Code2, Database, Server, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "全部", icon: null },
  { id: "前端开发", icon: Code2 },
  { id: "后端开发", icon: Server },
  { id: "数据库", icon: Database },
  { id: "DevOps", icon: Server },
  { id: "设计", icon: Palette },
];

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState("全部");

  const filteredSkills = useMemo(() => {
    if (activeCategory === "全部") return skills;
    return skills.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="py-24 md:py-32 bg-dark-950 relative">
      <div className="container">
        <div ref={ref} className="text-center mb-16">
          <span
            className={`inline-block text-amber-gold text-sm font-medium tracking-wider uppercase mb-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            我的技能
          </span>
          <h2
            className={`font-display text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            专业<span className="text-gradient">技能栈</span>
          </h2>
          <p
            className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            多年来积累的技术栈，从前端到后端，从设计到部署
          </p>
        </div>

        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2",
                  activeCategory === category.id
                    ? "bg-amber-gold text-dark-950 shadow-lg shadow-amber-gold/20"
                    : "bg-dark-800 text-gray-400 hover:text-amber-gold border border-dark-700 hover:border-amber-gold/30"
                )}
              >
                {Icon && <Icon size={16} />}
                {category.id}
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              className={cn(
                "bg-dark-800/50 border border-dark-700 rounded-xl p-5 card-glow hover:border-amber-gold/30 transition-all duration-500 group",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              )}
              style={{ transitionDelay: `${400 + index * 50}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-white font-medium group-hover:text-amber-gold transition-colors duration-300">
                  {skill.name}
                </span>
                <span className="text-amber-gold font-semibold text-sm">
                  {skill.level}%
                </span>
              </div>
              <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-gold to-amber-glow rounded-full skill-bar-fill transition-all duration-1000 ease-out"
                  style={{
                    width: isVisible ? `${skill.level}%` : "0%",
                    transitionDelay: `${600 + index * 50}ms`,
                  }}
                />
              </div>
              <div className="mt-2 text-xs text-gray-500">
                {skill.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
