import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";

export default function AboutPreview() {
  return (
    <section className="py-24 md:py-32 bg-cream-200/50 relative overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
          <div className="relative">
            <div className="aspect-[3/4] bg-cream-300 overflow-hidden">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20creative%20designer%20warm%20toned%20editorial%20photography%20soft%20light&image_size=portrait_4_3"
                alt="Memin portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-2 border-brick-500" />
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-gold-500/20" />
          </div>
        </div>

          <div className="lg:col-span-7">
            <span className="text-sm tracking-widest uppercase text-brick-500 font-medium">
              关于我
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-8 tracking-tight">
              设计是一场
              <span className="italic text-brick-500"> 持续探索 </span>
              的旅程
            </h2>

            <div className="relative pl-8 border-l-2 border-brick-500/30 mb-8">
              <Quote size={28} className="text-brick-500/30 mb-4" />
              <p className="text-lg text-charcoal-700 leading-relaxed italic">
                好的设计不只是好看，更要能解决问题、传递情感、创造价值。
                每一个项目都是一次新的探索，我享受这个过程。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-10">
              <div>
                <span className="font-display text-4xl font-bold text-brick-500">6+</span>
                <p className="text-sm text-charcoal-600 mt-1">年设计经验</p>
              </div>
              <div>
                <span className="font-display text-4xl font-bold text-brick-500">50+</span>
                <p className="text-sm text-charcoal-600 mt-1">完成项目</p>
              </div>
              <div>
                <span className="font-display text-4xl font-bold text-brick-500">30+</span>
                <p className="text-sm text-charcoal-600 mt-1">合作客户</p>
              </div>
            </div>

            <p className="text-charcoal-600 leading-relaxed mb-8 max-w-xl">
              毕业于中央美术学院视觉传达设计专业，曾在多家知名设计机构工作。
              2022 年开始独立设计师生涯，专注于品牌设计与数字产品领域。
              相信设计之余热爱摄影、旅行与阅读。
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal-900 text-cream-100 font-medium hover:bg-brick-500 transition-all duration-300 group"
            >
              了解更多
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
