import { Link } from "react-router-dom";
import { Instagram, Dribbble, Github, Linkedin, Twitter, Mail } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  instagram: <Instagram size={18} />,
  dribbble: <Dribbble size={18} />,
  github: <Github size={18} />,
  linkedin: <Linkedin size={18} />,
  twitter: <Twitter size={18} />,
  mail: <Mail size={18} />,
};

const socialItems = [
  { name: "instagram", url: "#" },
  { name: "dribbble", url: "#" },
  { name: "github", url: "#" },
  { name: "linkedin", url: "#" },
  { name: "twitter", url: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-cream-100 pt-20 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-charcoal-700">
          <div className="md:col-span-5">
            <h3 className="font-display text-4xl font-bold mb-4">
              Memin<span className="text-brick-500">.</span>
            </h3>
            <p className="text-charcoal-600 max-w-md leading-relaxed">
              专注于品牌设计、数字产品与创意方向的独立设计师。
              用设计讲述有温度的故事。
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold tracking-widest uppercase text-charcoal-600 mb-6">
              导航
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-cream-200 hover:text-brick-500 transition-colors">
                  首页
                </Link>
              </li>
              <li>
                <Link to="/works" className="text-cream-200 hover:text-brick-500 transition-colors">
                  作品
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream-200 hover:text-brick-500 transition-colors">
                  关于
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream-200 hover:text-brick-500 transition-colors">
                  联系
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-sm font-semibold tracking-widest uppercase text-charcoal-600 mb-6">
              关注
            </h4>
            <div className="flex flex-wrap gap-3">
              {socialItems.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  className="w-11 h-11 flex items-center justify-center border border-charcoal-700 rounded-full text-cream-200 hover:bg-brick-500 hover:border-brick-500 hover:text-white transition-all duration-300"
                  aria-label={item.name}
                >
                  {iconMap[item.name]}
                </a>
              ))}
            </div>
            <div className="mt-8">
              <a
                href="mailto:hello@memin.studio"
                className="text-cream-200 hover:text-brick-500 transition-colors font-medium"
              >
                hello@memin.studio
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-charcoal-600 text-sm">
            © 2024 Memin. 用心设计每一个细节。
          </p>
          <p className="text-charcoal-600 text-sm">
            Designed & Built with ♥
          </p>
        </div>
      </div>
    </footer>
  );
}
