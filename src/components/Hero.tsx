import { useState, useEffect } from "react";
import { ArrowDown, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { personalInfo, socialLinks } from "@/data/portfolio";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = personalInfo.typingTexts[textIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setTextIndex((prev) => (prev + 1) % personalInfo.typingTexts.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex]);

  const getSocialIcon = (icon: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      github: <Github size={20} />,
      linkedin: <Linkedin size={20} />,
      twitter: <Twitter size={20} />,
      mail: <Mail size={20} />,
    };
    return iconMap[icon] || null;
  };

  const handleScrollDown = () => {
    const element = document.querySelector("#about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-noise"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-gold/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-glow/5 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="container relative z-10 text-center px-4">
        <div className="animate-fade-in-down" style={{ animationDelay: "0.2s", opacity: 0 }}>
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-amber-gold border border-amber-gold/30 rounded-full bg-amber-gold/5">
            👋 欢迎来到我的世界
          </span>
        </div>

        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <span className="text-white">你好，我是</span>
          <br />
          <span className="text-gradient">{personalInfo.name}</span>
        </h1>

        <div
          className="h-10 md:h-12 mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.6s", opacity: 0 }}
        >
          <p className="text-xl md:text-2xl text-gray-400 font-light">
            我是一名 <span className="text-amber-gold font-medium">{displayText}</span>
            <span className="animate-pulse text-amber-gold">|</span>
          </p>
        </div>

        <p
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 animate-fade-in-up"
          style={{ animationDelay: "0.8s", opacity: 0 }}
        >
          {personalInfo.tagline}
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up"
          style={{ animationDelay: "1s", opacity: 0 }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 bg-amber-gold text-dark-950 rounded-full font-semibold hover:bg-amber-glow transition-all duration-300 hover:shadow-xl hover:shadow-amber-gold/20 hover:-translate-y-0.5"
          >
            查看作品
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 border border-gray-600 text-gray-300 rounded-full font-medium hover:border-amber-gold hover:text-amber-gold transition-all duration-300 hover:-translate-y-0.5"
          >
            联系我
          </a>
        </div>

        <div
          className="flex items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "1.2s", opacity: 0 }}
        >
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full border border-dark-700 text-gray-400 hover:text-amber-gold hover:border-amber-gold/50 hover:bg-amber-gold/5 transition-all duration-300 hover:-translate-y-1"
              aria-label={social.name}
            >
              {getSocialIcon(social.icon)}
            </a>
          ))}
        </div>
      </div>

      <button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-amber-gold transition-colors duration-300 animate-bounce"
        aria-label="向下滚动"
      >
        <ArrowDown size={28} />
      </button>
    </section>
  );
}
