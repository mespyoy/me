import { skills } from "@/data/profile";

export default function SkillCloud() {
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <div>
      <h3 className="font-display text-2xl font-semibold mb-8">技能专长</h3>

      <div className="space-y-8">
        {categories.map((cat) => {
          const catSkills = skills.filter((s) => s.category === cat);
          return (
            <div key={cat}>
              <p className="text-sm text-charcoal-600 font-medium mb-4 uppercase tracking-wider">
                {cat}
              </p>
              <div className="space-y-4">
                {catSkills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-charcoal-800">{skill.name}</span>
                      <span className="text-sm text-charcoal-600">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-brick-500 to-gold-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
