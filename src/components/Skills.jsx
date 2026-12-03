import { useState } from "react";
import {
  Server,
  Layers,
  Database,
  KeyRound,
  Code2,
  LayoutGrid,
  FileCode,
  Globe,
  Zap,
  GitBranch,
  Box,
  MonitorSmartphone,
  ArrowLeftRight,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const iconMap = {
  "Vue.js": Code2,
  "Express.js": Server,
  "JavaScript": FileCode,
  "Tailwind CSS": LayoutGrid,
  "PrimeVue": LayoutGrid,
  "PostgreSQL": Database,
  "MySQL": Database,
  "REST API & JWT": KeyRound,
  "PHP Laravel": Layers,
  "HTML5 & CSS3": Globe,
  "Responsive Web Design": MonitorSmartphone,
  "Vite": Zap,
  "Axios": ArrowLeftRight,
  "Git & GitHub": GitBranch,
  "Tauri": Box,
  "React": Code2,
  "Bootstrap": LayoutGrid,
};

function Skills() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredTech =
    activeFilter === "all"
      ? t.skills.items
      : t.skills.items.filter((item) => item.category === activeFilter);

  return (
    <section
      id="keahlian"
      className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-slate-900/30 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs sm:text-sm uppercase tracking-wider text-accent-600 dark:text-accent-400 font-semibold">
              {t.skills.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
              {t.skills.heading}
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {t.skills.filters.map((btn) => {
              const isActive = activeFilter === btn.value;
              return (
                <button
                  key={btn.value}
                  onClick={() => setActiveFilter(btn.value)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-accent-600 text-white shadow-sm"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-accent-500"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Tech Stack Grid */}
        <div
          id="tech-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
        >
          {filteredTech.map((tech, index) => {
            const IconComponent = iconMap[tech.name] || Server;
            return (
              <div
                key={index}
                className="group p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none hover:border-accent-500/60 transition-all duration-300 hover:-translate-y-1 accent-shadow-hover"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {tech.level}
                  </span>
                </div>
                <h3 className="font-bold text-base group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                  {tech.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  {tech.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
