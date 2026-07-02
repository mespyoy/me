import { Instagram, Dribbble, Github, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "邮箱", value: "hello@memin.studio" },
  { icon: MapPin, label: "位置", value: "中国 · 北京" },
  { icon: Phone, label: "电话", value: "+86 138 0000 0000" },
];

const socials = [
  { icon: Instagram, label: "Instagram", url: "#" },
  { icon: Dribbble, label: "Dribbble", url: "#" },
  { icon: Github, label: "GitHub", url: "#" },
  { icon: Linkedin, label: "LinkedIn", url: "#" },
  { icon: Twitter, label: "Twitter", url: "#" },
];

export default function SocialLinks() {
  return (
    <div className="space-y-10">
      <div>
        <h3 className="font-display text-2xl font-semibold mb-6">联系方式</h3>
        <div className="space-y-5">
          {contactInfo.map((item) => (
            <div key={item.label} className="flex items-start gap-4">
              <div className="w-11 h-11 bg-brick-500/10 flex items-center justify-center shrink-0">
                <item.icon size={20} className="text-brick-500" />
              </div>
              <div>
                <p className="text-sm text-charcoal-600">{item.label}</p>
                <p className="font-medium text-charcoal-900">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold mb-6">社交媒体</h3>
        <div className="flex flex-wrap gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              className="w-12 h-12 flex items-center justify-center border border-cream-300 text-charcoal-700 hover:bg-brick-500 hover:border-brick-500 hover:text-white transition-all duration-300"
              aria-label={social.label}
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
      </div>

      <div className="p-6 bg-cream-200/50 border border-cream-300">
        <p className="text-charcoal-700 leading-relaxed">
          目前接受 2024 年下半年的新项目合作。
          如果您有有趣的想法，欢迎随时联系我！
        </p>
      </div>
    </div>
  );
}
