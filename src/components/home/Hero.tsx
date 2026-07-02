import { ArrowDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh flex items-center noise-bg overflow-hidden">
      <div className="absolute top-20 right-10 w-64 h-64 bg-brick-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

      <div className="container relative z-10 pt-20 pb-12">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-10 xl:col-span-9">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 bg-cream-200/80 rounded-full text-sm text-charcoal-700 mb-8 opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
            >
              <Sparkles size={16} className="text-gold-500" />
              <span>接受  独立设计师 / 2024 作品集</span>
            </div>

            <h1
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.95] tracking-tight text-balance opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
            >
              <span className="block">用设计</span>
              <span className="block italic text-brick-500">讲述</span>
              <span className="block">有温度的故事</span>
            </h1>
          </div>

          <div className="col-span-12 md:col-span-8 lg:col-span-6 mt-12 lg:mt-16">
            <p
              className="text-lg md:text-xl text-charcoal-600 leading-relaxed max-w-lg opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
            >
              你好，我是 Memin — 一名专注于品牌设计与数字产品的独立设计师。
              六年设计经验，服务过从初创品牌到成熟企业的各类客户。
              相信好的设计应该兼具美感与商业价值。
            </p>

            <div
              className="mt-10 flex flex-wrap gap-6 opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
            >
              <a
                href="#works" className="group inline-flex items-center gap-3 px-8 py-4 bg-brick-500 text-white font-medium rounded-sm hover:bg-brick-600 transition-all duration-300 hover:shadow-lg hover:shadow-brick-500/25">
                查看作品
                <ArrowDown size={18} className="transition-transform group-hover:translate-y-1" />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-2 py-4 text-charcoal-900 font-medium link-underline"
              >
                联系我
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-charcoal-600 to-transparent animate-pulse" />
      </div>

      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block">
        <span className="writing-vertical text-xs tracking-[0.3em] uppercase text-charcoal-600">
          Est. 2018 — Independent Designer
        </span>
      </div>
    </section>
  );
}
