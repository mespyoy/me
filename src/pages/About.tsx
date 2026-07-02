import Timeline from "@/components/about/Timeline";
import SkillCloud from "@/components/about/SkillCloud";

export default function About() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="text-sm tracking-widest uppercase text-brick-500 font-medium">
                关于我
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-bold mt-3 tracking-tight">
                你好，我是 Memin
              </h1>

              <div className="mt-8 aspect-[4/5] bg-cream-200 overflow-hidden">
                <img
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20young%20asian%20creative%20designer%20warm%20toned%20editorial%20photography%20natural%20light&image_size=portrait_4_3"
                  alt="Memin"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-10">
                <SkillCloud />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="prose prose-lg max-w-none mb-16">
              <p className="text-xl text-charcoal-700 leading-relaxed mb-6">
                一名专注于品牌设计与数字产品的独立设计师，
                拥有六年以上的专业设计经验。
              </p>
              <p className="text-charcoal-600 leading-relaxed mb-6">
                我相信设计是解决问题的艺术，每一个项目都是一次深入理解用户需求、
                探索品牌价值、创造独特体验的旅程。好的设计不仅要美观，
                更要能够有效传达信息、引发共鸣、创造商业价值。
              </p>
              <p className="text-charcoal-600 leading-relaxed mb-6">
                从品牌识别系统到数字产品界面，从印刷设计到动效交互，
                我享受在不同设计领域之间跨界探索的过程。
                每一次新的尝试都是一次学习和成长的机会。
              </p>
              <p className="text-charcoal-600 leading-relaxed">
                设计之余，我热爱摄影、旅行和阅读。
                相信生活中的每一次体验都会成为设计灵感的来源。
              </p>
            </div>

            <Timeline />
          </div>
        </div>
      </div>
    </section>
  );
}
