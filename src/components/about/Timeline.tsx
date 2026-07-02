import { Briefcase, GraduationCap } from "lucide-react";
import { experiences } from "@/data/profile";

export default function Timeline() {
  const workExp = experiences.filter((e) => e.type === "work");
  const eduExp = experiences.filter((e) => e.type === "education");

  return (
    <div className="space-y-16">
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-brick-500/10 flex items-center justify-center rounded-full">
            <Briefcase size={20} className="text-brick-500" />
          </div>
          <h3 className="font-display text-2xl font-semibold">工作经历</h3>
        </div>

        <div className="relative pl-8">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-cream-300" />

          <div className="space-y-10">
            {workExp.map((exp) => (
              <div key={exp.id} className="relative">
                <div className="absolute -left-[22px] top-1.5 w-3.5 h-3.5 bg-brick-500 rounded-full border-4 border-cream-100" />

                <div className="bg-cream-50 p-6 border border-cream-200 hover:border-brick-500/30 transition-colors duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h4 className="font-display text-xl font-semibold">{exp.title}</h4>
                    <span className="text-sm text-brick-500 font-medium">{exp.period}</span>
                  </div>
                  <p className="text-charcoal-700 font-medium mb-3">{exp.organization}</p>
                  <p className="text-charcoal-600 leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gold-500/10 flex items-center justify-center rounded-full">
            <GraduationCap size={20} className="text-gold-500" />
          </div>
          <h3 className="font-display text-2xl font-semibold">教育背景</h3>
        </div>

        <div className="relative pl-8">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-cream-300" />

          <div className="space-y-10">
            {eduExp.map((exp) => (
              <div key={exp.id} className="relative">
                <div className="absolute -left-[22px] top-1.5 w-3.5 h-3.5 bg-gold-500 rounded-full border-4 border-cream-100" />

                <div className="bg-cream-50 p-6 border border-cream-200 hover:border-gold-500/30 transition-colors duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h4 className="font-display text-xl font-semibold">{exp.title}</h4>
                    <span className="text-sm text-gold-500 font-medium">{exp.period}</span>
                  </div>
                  <p className="text-charcoal-700 font-medium mb-3">{exp.organization}</p>
                  <p className="text-charcoal-600 leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
