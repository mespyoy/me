import { Github, Linkedin, Twitter, Mail, ArrowUp, Heart } from 'lucide-react';
import { navLinks } from '@/data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-dark-950 border-t border-dark-800/50 pt-16 pb-8">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div className="md:col-span-2">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="font-display text-3xl font-bold text-white hover:text-primary-400 transition-colors inline-block mb-4"
            >
              Mem<span className="text-primary-500">in</span>
            </a>
            <p className="text-dark-400 max-w-md leading-relaxed mb-6">
              热爱创造的全栈开发者，专注于打造优雅、高性能的数字产品体验。
              用代码实现创意，用设计传递价值。
            </p>
            <div className="flex gap-3">
              {[
                { icon: Github, href: 'https://github.com' },
                { icon: Linkedin, href: 'https://linkedin.com' },
                { icon: Twitter, href: 'https://twitter.com' },
                { icon: Mail, href: 'mailto:hello@memin.dev' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-dark-800/50 border border-dark-700/50 flex items-center justify-center text-dark-400 hover:text-primary-400 hover:border-primary-500/30 hover:bg-dark-800 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">快速导航</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">联系方式</h4>
            <ul className="space-y-3 text-dark-400 text-sm">
              <li>
                <a
                  href="mailto:hello@memin.dev"
                  className="hover:text-primary-400 transition-colors"
                >
                  hello@memin.dev
                </a>
              </li>
              <li>+86 138 8888 8888</li>
              <li>中国 · 上海</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © {new Date().getFullYear()} Memin. All rights reserved.
          </p>
          <p className="text-dark-500 text-sm flex items-center gap-1.5">
            Made with <Heart className="w-4 h-4 text-primary-500 fill-primary-500" /> by Memin
          </p>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30 flex items-center justify-center hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-1 transition-all duration-300 z-30"
        title="回到顶部"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
