import { useInView, useCountUp } from '@/hooks/useScrollSpy';
import { stats, experiences } from '@/data/portfolioData';
import { Briefcase, Award, Coffee, Code2 } from 'lucide-react';

export default function About() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto">
        <div ref={ref} className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span
            className={`inline-block text-primary-400 font-medium text-sm tracking-wider uppercase mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            关于我
          </span>
          <h2
            className={`section-title text-balance transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            热爱创造的
            <span className="text-gradient">数字工匠</span>
          </h2>
          <p
            className={`section-subtitle mx-auto transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            6年以上全栈开发经验，专注于打造高质量的 Web 应用和数字产品
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div
            className={`lg:col-span-2 transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative">
              <div className="glass-card p-8">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-display text-6xl md:text-7xl font-bold shadow-2xl shadow-primary-500/30">
                      M
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    <span className="text-dark-300">高级全栈工程师</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    <span className="text-dark-300">多项技术专利持有者</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Coffee className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    <span className="text-dark-300">咖啡驱动的代码诗人</span>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-500/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent-500/20 rounded-full blur-2xl" />
            </div>
          </div>

          <div
            className={`lg:col-span-3 space-y-8 transition-all duration-700 delay-500 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white font-display">
                用代码创造美好体验
              </h3>
              <p className="text-dark-400 leading-relaxed text-lg">
                我是一名充满热情的全栈开发者，拥有超过6年的行业经验。我专注于使用现代技术栈构建高性能、用户友好的 Web 应用程序。
              </p>
              <p className="text-dark-400 leading-relaxed">
                从前端的精致界面到后端的稳健架构，我追求每一个细节的完美。我相信好的产品源于对用户需求的深刻理解和对技术的不懈追求。
                在工作之余，我热衷于参与开源项目，探索新技术，并分享我的知识和经验。
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <StatCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  isInView={isInView}
                  delay={index * 100}
                />
              ))}
            </div>

            <div className="pt-4">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-primary-400" />
                工作经历
              </h4>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-dark-700" />
                <div className="space-y-6">
                  {experiences.map((exp, index) => (
                    <div
                      key={index}
                      className="relative pl-12"
                      style={{
                        transitionDelay: `${600 + index * 150}ms`,
                      }}
                    >
                      <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-primary-500 ring-4 ring-dark-950" />
                      <div className="glass-card p-5 hover:border-primary-500/30 transition-all duration-300">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-primary-400 text-sm font-medium">
                            {exp.year}
                          </span>
                        </div>
                        <h5 className="text-white font-semibold text-lg mb-1">
                          {exp.title}
                        </h5>
                        <p className="text-dark-400 text-sm mb-2">{exp.company}</p>
                        <p className="text-dark-500 text-sm leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  suffix,
  isInView,
  delay,
}: {
  label: string;
  value: number;
  suffix: string;
  isInView: boolean;
  delay: number;
}) {
  const count = useCountUp(value, 2000, isInView);

  const formatNumber = (num: number): string => {
    if (num >= 10000) {
      return (num / 10000).toFixed(0) + '万';
    }
    return num.toLocaleString();
  };

  return (
    <div
      className="glass-card p-4 md:p-5 text-center hover:border-primary-500/30 transition-all duration-500"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-2xl md:text-3xl font-bold text-white font-display mb-1">
        {formatNumber(count)}
        <span className="text-primary-400">{suffix}</span>
      </div>
      <div className="text-dark-500 text-sm">{label}</div>
    </div>
  );
}
