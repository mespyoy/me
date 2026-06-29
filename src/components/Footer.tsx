import { ArrowUp, Heart, Github, Linkedin, Twitter, Dribbble, Mail } from "lucide-react";
import { navLinks, socialLinks } from "@/data/portfolio";

const iconMap: Record<string, React.ComponentType<{ size?: number | string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  dribbble: Dribbble,
  mail: Mail,
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-20 pb-8 bg-dark-950">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <span className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-glow">
                <span className="font-display font-bold text-dark-900 text-lg">M</span>
              </span>
              <span className="font-display text-2xl font-semibold text-gradient-gold">
                Memin
              </span>
            </a>
            <p className="text-gray-400 max-w-md leading-relaxed mb-6">
              用代码创造优雅的数字体验。专注于前端开发、UI 设计和全栈解决方案。
              让我们一起打造令人难忘的产品。
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = iconMap[social.icon] || Mail;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-dark-800 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-gold-gradient hover:text-dark-900 hover:border-transparent transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">快速导航</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">服务项目</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-gold-400 transition-colors cursor-default">
                网站开发
              </li>
              <li className="hover:text-gold-400 transition-colors cursor-default">
                移动应用
              </li>
              <li className="hover:text-gold-400 transition-colors cursor-default">
                UI/UX 设计
              </li>
              <li className="hover:text-gold-400 transition-colors cursor-default">
                技术咨询
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm flex items-center gap-2">
            © {new Date().getFullYear()} Memin. 用
            <Heart size={14} className="text-gold-500 fill-gold-500" />
            精心打造
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <a href="#" className="hover:text-gold-400 transition-colors">
              隐私政策
            </a>
            <a href="#" className="hover:text-gold-400 transition-colors">
              使用条款
            </a>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gold-gradient text-dark-900 flex items-center justify-center shadow-gold-glow hover:shadow-gold-glow-lg hover:scale-110 transition-all duration-300 z-40"
        aria-label="回到顶部"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}
