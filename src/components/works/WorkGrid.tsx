import { useState } from "react";
import { Link } from "react-router-dom";
import type { Work } from "@/types";

interface WorkGridProps {
  works: Work[];
  categories: string[];
}

export default function WorkGrid({ works, categories }: WorkGridProps) {
  const [activeCategory, setActiveCategory] = useState("全部");

  const filteredWorks =
    activeCategory === "全部"
      ? works
      : works.filter((w) => w.category === activeCategory);

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 text-sm font-medium transition-all duration-300 ${
              activeCategory === cat
                ? "bg-charcoal-900 text-cream-100"
                : "bg-transparent text-charcoal-700 border border-cream-300 hover:border-charcoal-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {filteredWorks.map((work, index) => (
          <Link
            key={work.id}
            to={`/works/${work.id}`}
            className="group block"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="relative overflow-hidden bg-cream-200 aspect-[4/5] mb-5">
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/30 transition-all duration-500" />
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-4 py-2 bg-cream-100 text-charcoal-900 text-sm font-medium">
                  查看详情
                </span>
              </div>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold group-hover:text-brick-500 transition-colors">
                  {work.title}
                </h3>
                <p className="text-sm text-charcoal-600 mt-1">{work.category}</p>
              </div>
              <span className="text-sm text-charcoal-600 font-light whitespace-nowrap">
                {work.year}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filteredWorks.length === 0 && (
        <div className="text-center py-20 text-charcoal-600">
          该分类下暂无作品
        </div>
      )}
    </div>
  );
}
