import { useState, useEffect } from "react";
import { ArrowUp, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { socialLinks } from "@/data/portfolio";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getSocialIcon = (icon: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      github: <Github size={18} />,
      linkedin: <Linkedin size={18} />,
      twitter: <Twitter size={18} />,
      mail: <Mail size={18} />,
    };
    return iconMap[icon] || null;
  };

  return (
    <footer className="bg-dark-900 border-t border-dark-700/50 py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="font-display text-2xl font-bold text-gradient tracking-wide inline-block mb-2"
            >
              Memin
            </a>
            <p className="text-gray-500 text-sm">
              用代码构建优雅的数字体验
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-dark-800 border border-dark-700 text-gray-400 hover:text-amber-gold hover:border-amber-gold/50 transition-all duration-300 hover:-translate-y-0.5"
                aria-label={social.name}
              >
                {getSocialIcon(social.icon)}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-700/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Memin. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm">
            Built with React + TailwindCSS
          </p>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 flex items-center justify-center bg-amber-gold text-dark-950 rounded-full shadow-lg hover:bg-amber-glow transition-all duration-300 hover:-translate-y-1 z-40 ${
          showScrollTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="返回顶部"
      >
        <ArrowUp size={22} />
      </button>
    </footer>
  );
}
