import { ArrowDown, Sparkles, ArrowRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { useTypewriter, useScrollPosition } from "@/hooks/useScrollAnimation";

export default function Hero() {
  const { displayText, isComplete } = useTypewriter(personalInfo.tagline, 80, 800);
  const scrollY = useScrollPosition();

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center overflow-hidden noise-overlay"
    >
      <div className="absolute inset-0 bg-dark-radial" />

      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-dark-600/50 blur-3xl"
        style={{ transform: `translateY(${-scrollY * 0.2}px)` }}
      />

      <div className="absolute top-20 left-[10%] w-3 h-3 rounded-full bg-gold-400/60 animate-float" />
      <div
        className="absolute top-40 right-[15%] w-2 h-2 rounded-full bg-gold-300/40 animate-float-slow"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-32 left-[20%] w-4 h-4 rounded-full border border-gold-500/30 animate-float-fast"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-40 right-[25%] w-6 h-6 rounded-full border-2 border-gold-400/20 animate-float"
        style={{ animationDelay: "0.5s" }}
      />

      <div className="absolute top-1/3 right-[10%] w-16 h-16 border border-gold-500/20 rotate-45 animate-float-slow" />
      <div
        className="absolute bottom-1/4 left-[8%] w-12 h-12 border border-gold-400/15 rotate-12 animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="container relative z-10 text-center px-4">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glass gold-border mb-8"
          style={{ animation: "fadeUp 0.8s ease-out 0.2s both" }}
        >
          <Sparkles size={16} className="text-gold-400" />
          <span className="text-sm text-gray-300">欢迎来到我的数字世界</span>
        </div>

        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          style={{ animation: "fadeUp 0.8s ease-out 0.4s both" }}
        >
          <span className="text-gradient-gold">你好，我是</span>
          <br />
          <span className="text-white">{personalInfo.name}</span>
        </h1>

        <p
          className="text-xl md:text-2xl text-gray-400 mb-4 font-light h-8"
          style={{ animation: "fadeUp 0.8s ease-out 0.6s both" }}
        >
          {personalInfo.title}
        </p>

        <p
          className="text-lg text-gold-400/80 mb-12 h-7 font-display italic"
          style={{ animation: "fadeUp 0.8s ease-out 0.8s both" }}
        >
          {displayText}
          <span
            className={`inline-block w-0.5 h-5 bg-gold-400 ml-1 ${
              isComplete ? "animate-pulse" : ""
            }`}
          />
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: "fadeUp 0.8s ease-out 1s both" }}
        >
          <a href="#projects" className="btn-gold flex items-center gap-2">
            查看作品
            <ArrowRight size={18} />
          </a>
          <a href="#contact" className="btn-outline flex items-center gap-2">
            联系我
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-gold-400 transition-colors duration-300 group"
        style={{ animation: "fadeIn 1s ease-out 1.5s both" }}
      >
        <span className="text-xs tracking-widest uppercase">向下滚动</span>
        <ArrowDown
          size={20}
          className="animate-bounce group-hover:animate-none"
        />
      </a>
    </section>
  );
}
