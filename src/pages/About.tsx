import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { experiences } from "@/data/experience";
import { Briefcase, GraduationCap, Sparkles } from "lucide-react";

export default function About() {
  const ref = useScrollAnimation();

  return (
    <main className="pt-24 pb-20">
      <div className="container">
        <div className="max-w-3xl mx-auto mb-20">
          <p className="text-amber-400 text-sm tracking-widest uppercase mb-4 reveal">
            关于我
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-paper-100 mb-6 leading-tight reveal">
            你好，我是一名
            <br />
            <span className="italic text-paper-200">创意开发者</span>
          </h1>
          <p className="text-lg text-paper-300 leading-relaxed reveal">
            我热衷于将创意转化为优雅的代码，用技术与美学的融合打造令人难忘的数字体验。
            从前端架构到交互动效，从设计系统到用户体验，我享受每一个创造的过程。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20" ref={ref}>
          {[
            {
              icon: Sparkles,
              title: "设计思维",
              desc: "注重用户体验，追求像素级完美，相信好的设计能改变世界。",
            },
            {
              icon: Briefcase,
              title: "工程能力",
              desc: "扎实的技术功底，追求代码质量，关注性能与可维护性。",
            },
            {
              icon: GraduationCap,
              title: "持续学习",
              desc: "保持好奇心，紧跟技术前沿，在每一个项目中成长。",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="p-8 bg-ink-900/50 rounded-2xl border border-ink-800 reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 mb-6">
                <item.icon size={24} />
              </div>
              <h3 className="font-display text-xl text-paper-100 mb-3">
                {item.title}
              </h3>
              <p className="text-paper-300 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto" ref={ref}>
          <h2 className="font-display text-3xl text-paper-100 mb-12 reveal">
            经历时间线
          </h2>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-ink-800 md:-translate-x-1/2" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className={`relative reveal md:grid md:grid-cols-2 md:gap-12 ${
                    index % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-2"
                  }`}
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <div
                    className={`absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-amber-400 md:-translate-x-1/2 top-1.5 ring-4 ring-ink-950`}
                  />

                  <div
                    className={`pl-10 md:pl-0 ${
                      index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2 md:justify-start">
                      {exp.type === "work" ? (
                        <Briefcase
                          size={14}
                          className="text-amber-400"
                        />
                      ) : (
                        <GraduationCap
                          size={14}
                          className="text-amber-400"
                        />
                      )}
                      <span className="text-sm text-amber-400">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="font-display text-xl text-paper-100 mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-paper-300 mb-3">{exp.company}</p>
                    <p className="text-sm text-paper-300/80 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
