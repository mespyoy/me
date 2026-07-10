import {
  Zap,
  Code2,
  Layout,
  Palette,
  Server,
  Terminal,
  Database,
  Box,
  PenTool,
  Boxes,
} from 'lucide-react';
import { skills } from '@/data/portfolioData';
import { useInView } from '@/hooks/useScrollSpy';

const iconMap: Record<string, typeof Zap> = {
  Zap,
  Code2,
  Layout,
  Palette,
  Server,
  Terminal,
  Database,
  Box,
  PenTool,
  Boxes,
};

export default function Skills() {
  const { ref, isInView } = useInView(0.1);

  const frontendSkills = skills.filter((s) => s.category === 'frontend');
  const backendSkills = skills.filter((s) => s.category === 'backend');
  const designSkills = skills.filter((s) => s.category === 'design');
  const devopsSkills = skills.filter((s) => s.category === 'devops');

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="container mx-auto">
        <div ref={ref} className="max-w-3xl mx-auto text-center mb-16">
          <span
            className={`inline-block text-primary-400 font-medium text-sm tracking-wider uppercase mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            技能专长
          </span>
          <h2
            className={`section-title text-balance transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            我的
            <span className="text-gradient">技术栈</span>
          </h2>
          <p
            className={`section-subtitle mx-auto transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            多年的项目经验让我掌握了丰富的技术栈，能够独立完成从设计到部署的全流程开发
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <SkillCategory
            title="前端开发"
            description="打造精致、高性能的用户界面"
            skills={frontendSkills}
            isInView={isInView}
            delay={300}
            gradient="from-primary-500 to-primary-600"
          />

          <SkillCategory
            title="后端开发"
            description="构建稳健、可扩展的服务端架构"
            skills={backendSkills}
            isInView={isInView}
            delay={400}
            gradient="from-accent-500 to-accent-600"
          />

          <SkillCategory
            title="设计能力"
            description="创造美观、实用的视觉体验"
            skills={designSkills}
            isInView={isInView}
            delay={500}
            gradient="from-purple-500 to-purple-600"
          />

          <SkillCategory
            title="DevOps"
            description="自动化部署与运维，保障系统稳定"
            skills={devopsSkills}
            isInView={isInView}
            delay={600}
            gradient="from-emerald-500 to-emerald-600"
          />
        </div>

        <div
          className={`mt-16 grid grid-cols-3 md:grid-cols-6 gap-4 transition-all duration-700 delay-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {['React', 'Vue', 'TypeScript', 'Node.js', 'Python', 'Docker'].map(
            (tech, index) => (
              <div
                key={tech}
                className="glass-card p-4 md:p-5 text-center hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300"
                style={{ transitionDelay: `${800 + index * 50}ms` }}
              >
                <div className="text-white font-medium text-sm md:text-base">
                  {tech}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function SkillCategory({
  title,
  description,
  skills,
  isInView,
  delay,
  gradient,
}: {
  title: string;
  description: string;
  skills: typeof import('@/data/portfolioData').skills;
  isInView: boolean;
  delay: number;
  gradient: string;
}) {
  return (
    <div
      className={`glass-card p-6 md:p-8 transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mb-6">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
          {title}
        </h3>
        <p className="text-dark-400 text-sm">{description}</p>
      </div>

      <div className="space-y-5">
        {skills.map((skill, index) => {
          const IconComponent = iconMap[skill.icon] || Zap;
          return (
            <div key={skill.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}
                  >
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-dark-200 font-medium">{skill.name}</span>
                </div>
                <span className="text-dark-500 text-sm font-medium">
                  {skill.level}%
                </span>
              </div>
              <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${gradient} transition-all duration-1000 ease-out`}
                  style={{
                    width: isInView ? `${skill.level}%` : '0%',
                    transitionDelay: `${delay + 200 + index * 150}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
