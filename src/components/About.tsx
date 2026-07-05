import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { personalInfo, stats } from "@/data/portfolio";
import { MapPin, Mail, Calendar } from "lucide-react";

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 md:py-32 bg-dark-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-gold/30 to-transparent" />

      <div className="container">
        <div ref={ref} className="text-center mb-16">
          <span
            className={`inline-block text-amber-gold text-sm font-medium tracking-wider uppercase mb-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            关于我
          </span>
          <h2
            className={`font-display text-4xl md:text-5xl font-bold text-white transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            了解<span className="text-gradient">更多</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div
            className={`relative transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-amber-gold/20 to-transparent rounded-2xl blur-2xl" />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-dark-700">
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-4 -right-4 bg-dark-800 border border-dark-700 rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-300">可接受新项目</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-white mb-6">
              我是 {personalInfo.name}
            </h3>

            <div className="space-y-4 text-gray-400 leading-relaxed mb-8">
              {personalInfo.about.split("\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin size={18} className="text-amber-gold flex-shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail size={18} className="text-amber-gold flex-shrink-0" />
                <span>{personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Calendar size={18} className="text-amber-gold flex-shrink-0" />
                <span>5+ 年开发经验</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-dark-800/50 border border-dark-700 rounded-xl p-4 text-center hover:border-amber-gold/30 transition-colors duration-300"
                >
                  <div className="font-display text-2xl md:text-3xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
