import { ArrowDown, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grain">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950 to-ink-900" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-400/3 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="container relative z-10 pt-20">
        <div className="max-w-4xl">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-ink-700 bg-ink-800/30 text-sm text-paper-300 mb-8 opacity-0 animate-fade-in-down"
            style={{ animationDelay: "0.2s" }}
          >
            <Sparkles size={14} className="text-amber-400" />
            <span>开放合作中 · 2024</span>
          </div>

          <h1
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-paper-100 mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            创意开发者
            <br />
            <span className="gradient-text">打造数字体验</span>
          </h1>

          <p
            className="text-lg md:text-xl text-paper-300 max-w-xl leading-relaxed mb-10 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            专注于前端开发与交互设计，热衷于将创意转化为优雅的代码。
            用技术与美学的融合，打造令人难忘的数字产品体验。
          </p>

          <div
            className="flex flex-wrap items-center gap-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 bg-paper-100 text-ink-950 rounded-full font-medium hover:bg-amber-400 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-400/20"
            >
              查看作品
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 border border-ink-600 text-paper-100 rounded-full font-medium hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
            >
              联系我
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in" style={{ animationDelay: "1.2s" }}>
          <span className="text-xs text-paper-300 tracking-widest uppercase">Scroll</span>
          <button
            onClick={scrollToAbout}
            className="text-paper-300 hover:text-amber-400 transition-colors animate-bounce"
            aria-label="Scroll down"
          >
            <ArrowDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
