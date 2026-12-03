import { useEffect } from "react";
import { X, Cpu, ShieldAlert, CheckCircle2, ExternalLink } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { useLanguage } from "../context/LanguageContext";

function ProjectModal({ project, onClose }) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-500/15 text-accent-600 dark:text-accent-400">
              {project.category}
            </span>
            <span className="text-xs font-mono text-slate-400">
              {project.year}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Tutup Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold">{project.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tech?.map((techItem, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              >
                {techItem}
              </span>
            ))}
          </div>

          {/* Architecture & Technical Challenges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-2">
              <h4 className="font-bold text-sm flex items-center gap-2 text-accent-600 dark:text-accent-400">
                <Cpu className="w-4 h-4" />
                <span>{t.projects.modal.architectureTitle}</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {project.architecture}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-2">
              <h4 className="font-bold text-sm flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <ShieldAlert className="w-4 h-4" />
                <span>{t.projects.modal.challengesTitle}</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {project.challenges}
              </p>
            </div>
          </div>

          {/* Key Features List */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-500">
              {t.projects.modal.featuresTitle}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              {project.features?.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white text-sm font-semibold transition-all cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{t.projects.modal.liveDemo}</span>
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-all cursor-pointer"
            >
              <GithubIcon className="w-4 h-4" />
              <span>{t.projects.modal.sourceCode}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
