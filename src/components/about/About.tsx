import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function About() {
  const ref = useScrollAnimation();

  const stats = [
    { value: "5+", label: "年开发经验" },
    { value: "40+", label: "完成项目" },
    { value: "20+", label: "合作客户" },
    { value: "100%", label: "好评率" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-2">
            <div className="relative reveal">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-ink-800">
                <img
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20a%20young%20asian%20creative%20developer%20soft%20lighting%20dark%20background%20editorial%20style&image_size=portrait_4_3"
                  alt="Portrait"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-amber-400/30 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-amber-400/10 rounded-xl -z-10" />
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-amber-400 text-sm tracking-widest uppercase mb-4 reveal">
              关于我
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-paper-100 mb-6 leading-tight reveal">
              热爱代码与设计的
              <br />
              <span className="italic text-paper-200">创造者</span>
            </h2>
            <div className="space-y-4 text-paper-300 leading-relaxed reveal">
              <p>
                你好，我是一名专注于前端开发与交互设计的创意工程师。过去五年里，我有幸与众多优秀的团队和品牌合作，
                从初创公司到企业级项目，从概念设计到产品上线，每一个项目都是一次探索与成长的机会。
              </p>
              <p>
                我相信好的产品源于技术与美学的完美融合。在工作中，我注重每一个细节——从像素级的视觉还原，
                到毫秒级的动画曲线，再到代码的可维护性和可扩展性。我享受解决复杂问题的过程，
                也热衷于探索新技术的可能性。
              </p>
              <p>
                工作之余，我喜欢摄影、阅读和旅行。这些爱好让我保持对生活的好奇心，
                也不断为我的创作带来新的灵感。
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="reveal"
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <p className="font-display text-3xl md:text-4xl text-paper-100 mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-paper-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
