import { motion } from "framer-motion";
import { User, Briefcase, Code, Award } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { icon: Briefcase, label: "项目经验", value: 50, suffix: "+" },
  { icon: Code, label: "代码行数", value: 100000, suffix: "+" },
  { icon: Award, label: "行业经验", value: 5, suffix: "年" },
  { icon: User, label: "服务客户", value: 30, suffix: "+" },
];

const highlights = [
  "5+ 年全栈开发经验，深耕 Web 技术领域",
  "擅长 React、Vue、Node.js 等主流技术栈",
  "注重代码质量与用户体验的完美平衡",
  "持续学习新技术，保持技术敏感度",
];

export default function About() {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <section id="about" className="py-24 relative">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-primary-400 font-mono text-sm tracking-wider">
            // 01. 关于我
          </span>
          <h2 className="section-heading font-display mt-3 mb-4">
            用代码构建<span className="text-gradient">无限可能</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-3xl rotate-6" />
              <div className="absolute inset-0 glass-card rounded-3xl overflow-hidden glow-border">
                <div className="w-full h-full bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-5xl font-display font-bold text-dark-950 shadow-lg shadow-primary-500/20">
                      M
                    </div>
                    <p className="text-dark-400 font-mono text-sm">
                      {"<developer />"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-500/10 rounded-full blur-xl animate-float" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent-500/10 rounded-full blur-xl animate-float-slow" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-display font-semibold mb-4 text-dark-100">
              嗨，很高兴认识你 👋
            </h3>
            <p className="text-dark-400 leading-relaxed mb-6">
              我是一名充满热情的全栈开发者和创意设计师，专注于打造高质量的数字产品。
              从前端的像素级还原到后端的架构设计，我始终追求代码的优雅与产品体验的极致。
            </p>
            <p className="text-dark-400 leading-relaxed mb-8">
              在过去的几年里，我有幸与多家创业公司和企业合作，帮助他们将想法转化为现实。
              我相信好的产品源于对细节的执着和对用户的同理心。
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-3 text-dark-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
        >
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              delay={index * 0.1}
              isInView={isInView}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  delay,
  isInView,
}: {
  icon: typeof User;
  label: string;
  value: number;
  suffix: string;
  delay: number;
  isInView: boolean;
}) {
  const count = useCountUp(value, 2000, isInView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.7 + delay }}
      className="glass-card rounded-2xl p-6 text-center hover:border-primary-500/30 transition-all duration-300 group"
    >
      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
        <Icon className="w-6 h-6 text-primary-400" />
      </div>
      <div className="text-3xl font-display font-bold text-dark-100 mb-1">
        {count.toLocaleString()}
        <span className="text-primary-400">{suffix}</span>
      </div>
      <p className="text-sm text-dark-500">{label}</p>
    </motion.div>
  );
}
