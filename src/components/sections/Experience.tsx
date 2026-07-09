import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { experiences, type Experience } from "@/data/experience";
import { useInView } from "@/hooks/useInView";

export default function ExperienceSection() {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <section id="experience" className="py-24 relative bg-dark-900/30">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-primary-400 font-mono text-sm tracking-wider">
            // 04. 工作经历
          </span>
          <h2 className="section-heading font-display mt-3 mb-4">
            我的<span className="text-gradient">职业旅程</span>
          </h2>
          <p className="text-dark-400 text-lg">
            一路走来，每一段经历都是成长的印记
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-dark-700 to-transparent md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <TimelineItem
                key={exp.id}
                experience={exp}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  experience,
  index,
  isInView,
}: {
  experience: Experience;
  index: number;
  isInView: boolean;
}) {
  const isLeft = index % 2 === 0;
  const Icon = experience.type === "work" ? Briefcase : GraduationCap;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative flex items-center ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      } flex-row-reverse md:items-start`}
    >
      <div className="flex-1 md:pr-8 md:pl-0 pl-8">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="glass-card rounded-2xl p-6 glow-border cursor-default"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
              {experience.period}
            </span>
          </div>
          <h3 className="text-xl font-display font-semibold text-dark-100 mb-1">
            {experience.title}
          </h3>
          <p className="text-primary-400 font-medium mb-3">
            {experience.company}
          </p>
          <p className="text-dark-400 text-sm leading-relaxed">
            {experience.description}
          </p>
        </motion.div>
      </div>

      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary-500 border-4 border-dark-950 shadow-lg shadow-primary-500/30 z-10 mt-6">
        <div className="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-30" />
      </div>

      <div className="hidden md:block flex-1" />
    </motion.div>
  );
}
