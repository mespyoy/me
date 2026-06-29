import { MapPin, Code, Palette, Zap } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio";
import { useScrollAnimation, useCountUp } from "@/hooks/useScrollAnimation";

function StatCard({ value, label, suffix, delay }: { value: number; label: string; suffix?: string; delay: number }) {
  const { count, ref } = useCountUp(value, 2000);
  const { ref: animationRef, isVisible } = useScrollAnimation();

  return (
    <div
      ref={animationRef}
      className={`glass-card gold-border p-6 text-center transition-all duration-700 hover:shadow-gold-glow ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-2">
        <span ref={ref}>{count}</span>
        {suffix}
      </div>
      <div className="text-gray-400 text-sm">{label}</div>
    </div>
  );
}

export default function About() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  const tags = [
    "React", "TypeScript", "Node.js", "Next.js", "TailwindCSS",
    "PostgreSQL", "GraphQL", "Docker", "AWS", "Figma",
  ];

  const features = [
    { icon: Code, title: "前端开发", desc: "像素级还原，流畅交互" },
    { icon: Zap, title: "性能优化", desc: "极致速度，秒级加载" },
    { icon: Palette, title: "UI/UX 设计", desc: "美学与功能的平衡" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4 block">
            关于我
          </span>
          <h2 className="section-title mb-4">认识一下我</h2>
          <p className="section-subtitle mx-auto text-balance">
            一个对代码和设计都充满热情的创造者
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gold-gradient rounded-3xl opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative rounded-3xl overflow-hidden gold-border">
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-gray-300">正在接受新项目</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div>
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-white mb-4">
                {personalInfo.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg mb-4">
                {personalInfo.bio}
              </p>
              <div className="flex items-center gap-2 text-gray-500">
                <MapPin size={16} className="text-gold-500" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="glass-card p-4 hover:gold-border transition-all duration-300 group cursor-default"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <feature.icon
                    size={24}
                    className="text-gold-500 mb-3 group-hover:scale-110 transition-transform duration-300"
                  />
                  <h4 className="font-semibold text-white text-sm mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-gray-500 text-xs">{feature.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">技术栈</h4>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full text-sm bg-dark-700/50 text-gray-300 border border-white/5 hover:border-gold-500/30 hover:text-gold-400 transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
