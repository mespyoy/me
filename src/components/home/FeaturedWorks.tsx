import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { works } from "@/data/works";

export default function FeaturedWorks() {
  const featured = works.slice(0, 4);

  return (
    <section id="works" className="py-24 md:py-32 relative">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-sm tracking-widest uppercase text-brick-500 font-medium">
              精选作品
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-3 tracking-tight">
              近期项目
            </h2>
          </div>
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-charcoal-700 hover:text-brick-500 font-medium transition-colors group"
          >
            查看全部
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 md:gap-y-20">
          {featured.map((work, index) => (
            <Link
              key={work.id}
              to={`/works/${work.id}`}
              className={`group block ${
                index % 2 === 1 ? "md:mt-20" : ""
              }`}
            >
              <div className="relative overflow-hidden bg-cream-200 aspect-[4/3] mb-6">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/20 transition-all duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-cream-100/90 backdrop-blur-sm text-xs font-medium text-charcoal-800 rounded-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold group-hover:text-brick-500 transition-colors duration-300">
                  {work.title}
                </h3>
                  <p className="text-charcoal-600 mt-2">{work.category}</p>
                </div>
                <span className="text-sm text-charcoal-600 font-light">{work.year}</span>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {work.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 border border-cream-300 text-charcoal-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
