import { useState } from "react";
import { skills, skillCategories } from "@/data/portfolio";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function SkillBar({
  name,
  level,
  delay,
  isActive,
}: {
  name: string;
  level: number;
  delay: number;
  isActive: boolean;
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-gray-300 font-medium text-sm">{name}</span>
        <span className="text-gold-400 font-display text-sm">{level}%</span>
      </div>
      <div className="h-2 bg-dark-700/50 rounded-full overflow-hidden">
        <div
          className="h-full bg-gold-gradient rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isActive ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("frontend");
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  const filteredSkills = skills.filter(
    (skill) => skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4 block">
            专业技能
          </span>
          <h2 className="section-title mb-4">我的能力</h2>
          <p className="section-subtitle mx-auto text-balance">
            多年深耕细作，打造全方位的技术能力
          </p>
        </div>

        <div
          ref={contentRef}
          className={`max-w-4xl mx-auto transition-all duration-700 delay-200 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-gold-gradient text-dark-900 shadow-gold-glow"
                    : "bg-dark-700/50 text-gray-400 border border-white/5 hover:border-gold-500/30 hover:text-gold-400"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="glass-card gold-border p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-6">
              {filteredSkills.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 80}
                  isActive={contentVisible}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { label: "前端开发", value: "95%" },
              { label: "后端开发", value: "85%" },
              { label: "UI 设计", value: "88%" },
              { label: "DevOps", value: "80%" },
            ].map((item, index) => (
              <div
                key={item.label}
                className="text-center p-4 glass-card hover:gold-border transition-all duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="font-display text-2xl font-bold text-gradient-gold mb-1">
                  {item.value}
                </div>
                <div className="text-gray-400 text-xs">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
