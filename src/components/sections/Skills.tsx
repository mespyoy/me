import { motion } from "framer-motion";
import { Palette, Code2, Server, Wrench } from "lucide-react";
import { skills, skillCategories, type Skill } from "@/data/skills";
import { useInView } from "@/hooks/useInView";

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  design: Palette,
  tools: Wrench,
};

export default function Skills() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const categories = Object.keys(skillCategories) as Skill["category"][];

  return (
    <section id="skills" className="py-24 relative">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-primary-400 font-mono text-sm tracking-wider">
            // 03. 技能专长
          </span>
          <h2 className="section-heading font-display mt-3 mb-4">
            我的<span className="text-gradient">技术栈</span>
          </h2>
          <p className="text-dark-400 text-lg">
            多领域的技术积累，让我能够独立完成从设计到部署的全流程
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, catIndex) => {
            const categorySkills = skills.filter((s) => s.category === category);
            const Icon = categoryIcons[category];

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: catIndex * 0.15 }}
                className="glass-card rounded-2xl p-8 glow-border"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-dark-100">
                    {skillCategories[category]}
                  </h3>
                </div>

                <div className="space-y-5">
                  {categorySkills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      delay={catIndex * 0.15 + skillIndex * 0.1}
                      isInView={isInView}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SkillBar({
  skill,
  delay,
  isInView,
}: {
  skill: Skill;
  delay: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.3 + delay }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-dark-200 font-medium">{skill.name}</span>
        <span className="text-sm text-primary-400 font-mono">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{
            duration: 1.2,
            delay: 0.5 + delay,
            ease: "easeOut",
          }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-400"
        />
      </div>
    </motion.div>
  );
}
