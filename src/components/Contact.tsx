import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { personalInfo, socialLinks } from "@/data/portfolio";
import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  Twitter,
  CheckCircle,
} from "lucide-react";

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getSocialIcon = (icon: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      github: <Github size={20} />,
      linkedin: <Linkedin size={20} />,
      twitter: <Twitter size={20} />,
      mail: <Mail size={20} />,
    };
    return iconMap[icon] || null;
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-dark-950 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-gold/30 to-transparent" />

      <div className="container">
        <div ref={ref} className="text-center mb-16">
          <span
            className={`inline-block text-amber-gold text-sm font-medium tracking-wider uppercase mb-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            联系我
          </span>
          <h2
            className={`font-display text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            开始<span className="text-gradient">合作</span>
          </h2>
          <p
            className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            有项目想法或合作意向？随时联系我，让我们一起创造精彩
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          <div
            className={`lg:col-span-2 space-y-8 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div>
              <h3 className="font-display text-2xl font-semibold text-white mb-4">
                联系方式
              </h3>
              <p className="text-gray-400 mb-8">
                我随时欢迎新的机会和有趣的项目。无论是工作机会还是项目合作，都可以通过以下方式联系我。
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-amber-gold/10 rounded-xl border border-amber-gold/20 flex-shrink-0">
                  <Mail size={22} className="text-amber-gold" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">邮箱</h4>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-gray-400 hover:text-amber-gold transition-colors duration-300"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-amber-gold/10 rounded-xl border border-amber-gold/20 flex-shrink-0">
                  <MapPin size={22} className="text-amber-gold" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">位置</h4>
                  <p className="text-gray-400">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">社交媒体</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 flex items-center justify-center rounded-xl bg-dark-800 border border-dark-700 text-gray-400 hover:text-amber-gold hover:border-amber-gold/50 hover:bg-amber-gold/5 transition-all duration-300 hover:-translate-y-1"
                    aria-label={social.name}
                  >
                    {getSocialIcon(social.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-3 transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-dark-800/50 border border-dark-700 rounded-2xl p-6 md:p-8"
            >
              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3">
                  <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                  <span className="text-green-400">消息已发送！我会尽快回复您。</span>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    姓名
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-gold/50 focus:ring-1 focus:ring-amber-gold/50 transition-all duration-300"
                    placeholder="您的姓名"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    邮箱
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-gold/50 focus:ring-1 focus:ring-amber-gold/50 transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  主题
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-gold/50 focus:ring-1 focus:ring-amber-gold/50 transition-all duration-300"
                  placeholder="项目合作 / 工作机会 / 其他"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  消息
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-gold/50 focus:ring-1 focus:ring-amber-gold/50 transition-all duration-300 resize-none"
                  placeholder="请详细描述您的需求..."
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-amber-gold text-dark-950 rounded-xl font-semibold hover:bg-amber-glow transition-all duration-300 hover:shadow-lg hover:shadow-amber-gold/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    发送中...
                  </>
                ) : (
                  <>
                    发送消息
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
