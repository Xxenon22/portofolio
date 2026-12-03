import { useState } from "react";
import { Search, ArrowUpRight, FolderSearch } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import ProjectModal from "./ProjectModal";
import { useLanguage } from "../context/LanguageContext";

const projectMetadata = {
  "miles-lms": {
    tech: ["Vue.js", "Express.js", "PostgreSQL", "Tailwind CSS", "JWT Authentication"],
    demoUrl: "https://gigaananta.netlify.app",
    repoUrl: "https://github.com/Xxenon22",
  },
  "bla-library": {
    tech: ["Vue.js", "PHP Laravel", "MySQL", "REST API", "Tailwind CSS"],
    demoUrl: "https://gigaananta.netlify.app",
    repoUrl: "https://github.com/Xxenon22",
  },
  "abs-cashier": {
    tech: ["Vue.js", "Tailwind CSS", "JavaScript", "Figma", "Axios"],
    demoUrl: "https://gigaananta.netlify.app",
    repoUrl: "https://github.com/Xxenon22",
  },
};

function Projects() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const fullProjects = t.projects.items.map((item) => ({
    ...item,
    ...(projectMetadata[item.id] || {}),
  }));

  const filteredProjects = fullProjects.filter((proj) => {
    const matchCategory =
      activeCategory === "all" || proj.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchQuery =
      !q ||
      proj.title.toLowerCase().includes(q) ||
      proj.summary.toLowerCase().includes(q) ||
      proj.tech?.some((tItem) => tItem.toLowerCase().includes(q));
    return matchCategory && matchQuery;
  });

  const selectedProject = fullProjects.find((p) => p.id === selectedProjectId);

  return (
    <section
      id="proyek"
      className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs sm:text-sm uppercase tracking-wider text-accent-600 dark:text-accent-400 font-semibold">
              {t.projects.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
              {t.projects.heading}
            </h2>
          </div>

          {/* Search Input */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.projects.searchPlaceholder}
                className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 transition-all text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Project Category Filter Pills */}
        <div id="project-filters" className="flex flex-wrap gap-2 mb-10">
          {t.projects.filters.map((btn) => {
            const isActive = activeCategory === btn.value;
            return (
              <button
                key={btn.value}
                onClick={() => setActiveCategory(btn.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-accent-600 text-white"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-accent-500"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div
            id="projects-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none hover:border-accent-500/60 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 accent-shadow-hover"
              >
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-accent-500/10 text-accent-600 dark:text-accent-400">
                      {proj.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {proj.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech?.map((tItem, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300"
                      >
                        {tItem}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50/80 dark:bg-slate-950/60 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProjectId(proj.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 dark:text-accent-400 hover:underline cursor-pointer"
                  >
                    <span>{t.projects.cardDetail}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2">
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                      title="Source Code"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div
            id="projects-empty"
            className="text-center py-16 px-4 rounded-2xl bg-white dark:bg-slate-900/50 border border-dashed border-slate-300 dark:border-slate-700"
          >
            <FolderSearch className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold">{t.projects.emptyTitle}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {t.projects.emptyDesc}
            </p>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
        />
      )}
    </section>
  );
}

export default Projects;
