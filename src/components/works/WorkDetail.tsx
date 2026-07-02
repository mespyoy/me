import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Briefcase, User } from "lucide-react";
import { works } from "@/data/works";

export default function WorkDetail() {
  const { id } = useParams<{ id: string }>();
  const work = works.find((w) => w.id === id);

  if (!work) {
    return (
      <div className="container py-24 text-center">
        <p className="text-charcoal-600 mb-6">作品未找到</p>
        <Link
          to="/works"
          className="inline-flex items-center gap-2 text-brick-500 hover:text-brick-600"
        >
          <ArrowLeft size={18} />
          返回作品列表
        </Link>
      </div>
    );
  }

  const currentIndex = works.findIndex((w) => w.id === id);
  const prevWork = currentIndex > 0 ? works[currentIndex - 1] : null;
  const nextWork = currentIndex < works.length - 1 ? works[currentIndex + 1] : null;

  return (
    <article className="pb-24">
      <div className="container pt-12 pb-8">
        <Link
          to="/works"
          className="inline-flex items-center gap-2 text-charcoal-600 hover:text-brick-500 transition-colors text-sm mb-8"
        >
          <ArrowLeft size={16} />
          返回作品
        </Link>

        <div className="max-w-3xl">
          <span className="text-sm tracking-widest uppercase text-brick-500 font-medium">
            {work.category}
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 tracking-tight">
            {work.title}
          </h1>
          <p className="text-xl text-charcoal-600 mt-6 leading-relaxed">
            {work.description}
          </p>
        </div>
      </div>

      <div className="w-full aspect-[16/9] bg-cream-200 overflow-hidden mb-16">
        <img
          src={work.image}
          alt={work.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="space-y-8 lg:sticky lg:top-28">
              <div>
                <h3 className="text-sm tracking-widest uppercase text-charcoal-600 mb-4">
                  项目信息
                </h3>
                <div className="space-y-4">
                  {work.client && (
                    <div className="flex items-start gap-3">
                      <Briefcase size={18} className="text-brick-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-charcoal-600">客户</p>
                        <p className="font-medium">{work.client}</p>
                      </div>
                    </div>
                  )}
                  {work.role && (
                    <div className="flex items-start gap-3">
                      <User size={18} className="text-brick-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm text-charcoal-600">角色</p>
                        <p className="font-medium">{work.role}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <Calendar size={18} className="text-brick-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm text-charcoal-600">年份</p>
                      <p className="font-medium">{work.year}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm tracking-widest uppercase text-charcoal-600 mb-4">
                  标签
                </h3>
                <div className="flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1.5 border border-cream-300 text-charcoal-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="prose prose-lg max-w-none">
              <h2 className="font-display text-3xl font-bold mb-6">项目概述</h2>
              <p className="text-charcoal-700 leading-relaxed text-lg mb-8">
                {work.fullDescription}
              </p>

              <div className="grid grid-cols-2 gap-6 my-12">
                <div className="aspect-square bg-cream-200 overflow-hidden">
                  <img
                    src={work.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square bg-cream-200 overflow-hidden mt-8">
                  <img
                    src={work.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <h2 className="font-display text-3xl font-bold mb-6">设计思路</h2>
              <p className="text-charcoal-700 leading-relaxed mb-4">
                项目初始阶段，我们深入研究了客户的品牌历史、目标受众和市场定位。
                通过多轮工作坊和用户调研，明确了核心设计方向。
              </p>
              <p className="text-charcoal-700 leading-relaxed mb-4">
                设计过程中，我们注重每一个细节的打磨。从字体选择到色彩搭配，
                从版式布局到动效设计，每一个决策都服务于整体的品牌调性。
              </p>
              <p className="text-charcoal-700 leading-relaxed">
                最终交付的设计方案不仅满足了客户的功能需求，
                更在品牌形象提升方面取得了显著效果。
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-cream-300 mt-24 pt-12">
          <div className="flex justify-between items-center">
            {prevWork ? (
              <Link
                to={`/works/${prevWork.id}`}
                className="group flex items-center gap-3 text-charcoal-700 hover:text-brick-500 transition-colors"
              >
                <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
                <div>
                  <p className="text-sm text-charcoal-600">上一个</p>
                  <p className="font-display text-xl font-semibold">{prevWork.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextWork ? (
              <Link
                to={`/works/${nextWork.id}`}
                className="group flex items-center gap-3 text-charcoal-700 hover:text-brick-500 transition-colors text-right"
              >
                <div>
                  <p className="text-sm text-charcoal-600">下一个</p>
                  <p className="font-display text-xl font-semibold">{nextWork.title}</p>
                </div>
                <ArrowLeft size={20} className="rotate-180 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
