import { useEffect, useState } from 'react';
import { ArrowDown, Sparkles, Code2, Palette, Zap } from 'lucide-react';

const roles = [
  '全栈开发工程师',
  'UI/UX 设计师',
  '创意编程爱好者',
  '开源贡献者',
];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = isDeleting ? 50 : 120;

    if (!isDeleting && displayText === currentRole) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting
          ? currentRole.substring(0, prev.length - 1)
          : currentRole.substring(0, prev.length + 1)
      );
    }, timeout);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="aurora-bg">
        <div
          className="aurora-blob bg-primary-500 w-96 h-96 -top-20 -left-20 animate-float-slow"
          style={{ opacity: 0.15 }}
        />
        <div
          className="aurora-blob bg-accent-500 w-80 h-80 top-1/3 -right-10 animate-float-delay"
          style={{ opacity: 0.15 }}
        />
        <div
          className="aurora-blob bg-primary-600 w-72 h-72 bottom-20 left-1/4 animate-float"
          style={{ opacity: 0.1 }}
        />
      </div>

      <div className="particles-bg">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-10px',
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
              opacity: Math.random() * 0.5 + 0.2,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800/50 border border-dark-700/50 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-dark-300">欢迎来到我的数字世界</span>
          </div>

          <h1
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
          >
            你好，我是
            <br />
            <span className="text-gradient">Memin</span>
          </h1>

          <div
            className="text-xl md:text-2xl lg:text-3xl text-dark-300 mb-8 h-10 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}
          >
            <span className="text-primary-400 font-medium">{displayText}</span>
            <span className="inline-block w-0.5 h-7 bg-primary-400 ml-1 align-middle animate-pulse" />
          </div>

          <p
            className="text-dark-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
          >
            专注于创造优雅、高性能的数字产品体验。
            将创意与技术完美融合，打造令人难忘的交互设计。
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
          >
            <button onClick={scrollToAbout} className="btn-primary">
              探索更多
              <ArrowDown className="w-5 h-5" />
            </button>
            <a href="#portfolio" className="btn-secondary">
              查看作品
            </a>
          </div>

          <div
            className="flex flex-wrap justify-center gap-8 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '1.2s', animationFillMode: 'forwards' }}
          >
            {[
              { icon: Code2, label: '全栈开发', desc: '前后端精通' },
              { icon: Palette, label: 'UI 设计', desc: '视觉创意' },
              { icon: Zap, label: '性能优化', desc: '极致体验' },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 text-left">
                <div className="w-12 h-12 rounded-xl bg-dark-800/60 border border-dark-700/50 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <div className="text-white font-medium">{item.label}</div>
                  <div className="text-dark-500 text-sm">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-dark-600 flex items-start justify-center p-1">
          <div className="w-1 h-2.5 rounded-full bg-primary-400 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
