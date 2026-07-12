import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Mail, MapPin, ArrowRight, Check } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const ref = useScrollAnimation();

  const copyEmail = () => {
    navigator.clipboard.writeText("hello@example.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-ink-900/50" ref={ref}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-amber-400 text-sm tracking-widest uppercase mb-4 reveal">
              联系方式
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-paper-100 mb-6 leading-tight reveal">
              让我们
              <br />
              <span className="italic text-paper-200">一起创造</span>
            </h2>
            <p className="text-paper-300 text-lg mb-10 max-w-md reveal">
              无论是项目合作、工作机会，还是单纯想打个招呼，
              我都很期待收到你的消息。
            </p>

            <div className="space-y-6 reveal">
              <button
                onClick={copyEmail}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-ink-800 flex items-center justify-center text-amber-400 group-hover:bg-amber-400/10 transition-colors duration-300">
                  <Mail size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm text-paper-300">邮箱</p>
                  <p className="text-paper-100 group-hover:text-amber-400 transition-colors">
                    hello@example.com
                  </p>
                </div>
                {copied ? (
                  <Check size={16} className="text-green-400 ml-auto" />
                ) : (
                  <ArrowRight
                    size={16}
                    className="text-paper-300 ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                )}
              </button>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-ink-800 flex items-center justify-center text-amber-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-paper-300">位置</p>
                  <p className="text-paper-100">中国 · 北京</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-ink-800 reveal">
              <p className="text-sm text-paper-300 mb-4">在社交媒体上找到我</p>
              <div className="flex gap-3">
                {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="px-4 py-2 text-sm bg-ink-800 text-paper-300 rounded-lg hover:bg-ink-700 hover:text-paper-100 transition-colors duration-300"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal">
            <form
              onSubmit={handleSubmit}
              className="bg-ink-800/30 rounded-2xl p-8 border border-ink-800"
            >
              <h3 className="font-display text-2xl text-paper-100 mb-6">
                发送消息
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-paper-300 mb-2">
                    姓名
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-ink-900 border border-ink-700 rounded-lg text-paper-100 placeholder-paper-300/50 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all"
                    placeholder="你的名字"
                  />
                </div>

                <div>
                  <label className="block text-sm text-paper-300 mb-2">
                    邮箱
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-ink-900 border border-ink-700 rounded-lg text-paper-100 placeholder-paper-300/50 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-paper-300 mb-2">
                    消息
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-ink-900 border border-ink-700 rounded-lg text-paper-100 placeholder-paper-300/50 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all resize-none"
                    placeholder="聊聊你的想法..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                    submitted
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-paper-100 text-ink-950 hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-400/20"
                  }`}
                >
                  {submitted ? (
                    <>
                      <Check size={18} />
                      消息已发送
                    </>
                  ) : (
                    <>
                      发送消息
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
