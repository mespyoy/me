import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";
import { useScrollPosition } from "@/hooks/useScrollAnimation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 50;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-dark-900/90 backdrop-blur-xl border-b border-white/5 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-glow transition-transform duration-300 group-hover:scale-110">
            <span className="font-display font-bold text-dark-900 text-lg">M</span>
          </span>
          <span className="font-display text-xl font-semibold text-gradient-gold">
            Memin
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gray-300 hover:text-gold-400 transition-colors duration-300 relative group text-sm font-medium tracking-wide"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-gradient transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a href="#contact" className="btn-gold text-sm">
            联系我
          </a>
        </div>

        <button
          className="md:hidden text-gray-200 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="菜单"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`md:hidden fixed inset-0 top-[60px] bg-dark-900/98 backdrop-blur-xl transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="container flex flex-col items-center justify-center gap-8 py-12">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="text-2xl font-display text-gray-200 hover:text-gold-400 transition-colors duration-300"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: isOpen ? "fadeUp 0.5s ease-out forwards" : "none",
                opacity: isOpen ? 1 : 0,
              }}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={handleNavClick} className="btn-gold mt-4">
            联系我
          </a>
        </div>
      </div>
    </nav>
  );
}
