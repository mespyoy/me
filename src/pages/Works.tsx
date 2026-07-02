import WorkGrid from "@/components/works/WorkGrid";
import { works, categories } from "@/data/works";

export default function Works() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <span className="text-sm tracking-widest uppercase text-brick-500 font-medium">
            作品集
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 tracking-tight">
            精选设计项目
          </h1>
          <p className="text-lg text-charcoal-600 mt-6 leading-relaxed">
            从品牌识别到数字产品，每一个项目都是独特的创意旅程。
            以下是近年参与的一些代表性作品。
          </p>
        </div>

        <WorkGrid works={works} categories={categories} />
      </div>
    </section>
  );
}
