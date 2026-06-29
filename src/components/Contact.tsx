import { useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  Twitter,
  Dribbble,
  CheckCircle,
} from "lucide-react";
import { personalInfo, socialLinks } from "@/data/portfolio";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const iconMap: Record<string, React.ComponentType<{ size?: number | string }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  dribbble: Dribbble,
  mail: Mail,
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-dark-800/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-dark-600/30 blur-3xl" />

      <div className="container relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4 block">
            联系我
          </span>
          <h2 className="section-title mb-4">一起合作吧</h2>
          <p className="section-subtitle mx-auto text-balance">
            有项目想法？或者只是想打个招呼？随时联系我
          </p>
        </div>

        <div
          ref={formRef}
          className={`grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto transition-all duration-700 delay-200 ${
            formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white mb-6">
                联系方式
              </h3>
              <div className="space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 glass-card gold-border hover:shadow-gold-glow transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-full bg-gold-gradient/10 flex items-center justify-center group-hover:bg-gold-gradient/20 transition-colors">
                    <Mail size={20} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">邮箱</div>
                    <div className="text-gray-200">{personalInfo.email}</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 glass-card">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient/10 flex items-center justify-center">
                    <MapPin size={20} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">位置</div>
                    <div className="text-gray-200">{personalInfo.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">社交媒体</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = iconMap[social.icon] || Mail;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-dark-700/50 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-gold-gradient hover:text-dark-900 hover:border-transparent hover:shadow-gold-glow transition-all duration-300 hover:-translate-y-1"
                      aria-label={social.name}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card gold-border p-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                    姓名
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-dark-800/50 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300"
                    placeholder="你的名字"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                    邮箱
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-dark-800/50 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                  留言
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-dark-800/50 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300 resize-none"
                  placeholder="告诉我你的想法..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitted}
                className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle size={20} />
                    发送成功！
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
