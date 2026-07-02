import { useState } from "react";
import { Send, Check, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "请输入姓名";
    if (!formData.email.trim()) {
      newErrors.email = "请输入邮箱";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "请输入有效的邮箱地址";
    }
    if (!formData.message.trim()) newErrors.message = "请输入留言内容";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setStatus("idle"), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-sm font-medium text-charcoal-700 mb-2">
            姓名 <span className="text-brick-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-0 py-3 bg-transparent border-0 border-b-2 ${
              errors.name ? "border-brick-500" : "border-cream-300 focus:border-charcoal-900"
            } focus:ring-0 outline-none transition-colors text-charcoal-900`}
            placeholder="您的姓名"
          />
          {errors.name && (
            <p className="text-brick-500 text-sm mt-2">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal-700 mb-2">
            邮箱 <span className="text-brick-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-0 py-3 bg-transparent border-0 border-b-2 ${
              errors.email ? "border-brick-500" : "border-cream-300 focus:border-charcoal-900"
            } focus:ring-0 outline-none transition-colors text-charcoal-900`}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="text-brick-500 text-sm mt-2">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal-700 mb-2">
          主题
        </label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full px-0 py-3 bg-transparent border-0 border-b-2 border-cream-300 focus:border-charcoal-900 focus:ring-0 outline-none transition-colors text-charcoal-900"
          placeholder="项目主题（选填）"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal-700 mb-2">
          留言 <span className="text-brick-500">*</span>
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className={`w-full px-0 py-3 bg-transparent border-0 border-b-2 ${
            errors.message ? "border-brick-500" : "border-cream-300 focus:border-charcoal-900"
          } focus:ring-0 outline-none transition-colors text-charcoal-900 resize-none`}
          placeholder="告诉我关于您的项目..."
        />
        {errors.message && (
          <p className="text-brick-500 text-sm mt-2">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending" || status === "success"}
        className={`inline-flex items-center gap-3 px-8 py-4 font-medium transition-all duration-300 ${
          status === "success"
            ? "bg-green-600 text-white"
            : status === "sending"
            ? "bg-charcoal-700 text-cream-100 cursor-not-allowed"
            : "bg-charcoal-900 text-cream-100 hover:bg-brick-500 hover:shadow-lg hover:shadow-brick-500/25"
        }`}
      >
        {status === "success" ? (
          <>
            <Check size={20} />
            发送成功
          </>
        ) : status === "sending" ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            发送中...
          </>
        ) : (
          <>
            <Send size={18} />
            发送消息
          </>
        )}
      </button>
    </form>
  );
}
