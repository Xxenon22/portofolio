import Counter from "./Counter";
import { UserCheck, Briefcase, GraduationCap } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function About() {
  const { t } = useLanguage();

  return (
    <section
      id="tentang"
      className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="font-mono text-xs sm:text-sm uppercase tracking-wider text-accent-600 dark:text-accent-400 font-semibold">
            {t.about.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
            {t.about.heading}
          </h2>
        </div>

        {/* Animated Counters Grid */}
        <div
          id="stats-grid"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16"
        >
          {t.about.stats.map((stat, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none backdrop-blur-sm hover:border-accent-500/50 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-accent-600 dark:text-accent-400 font-mono">
                <Counter target={stat.target} duration={1500} />
                {stat.suffix}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Two Column: Bio & Career / Education Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Bio Summary & Education */}
          <div className="lg:col-span-5 space-y-6">
            {/* Bio Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2.5">
                <UserCheck className="w-5 h-5 text-accent-500" />
                <span>{t.about.summaryTitle}</span>
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                {t.about.summaryP1}
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                {t.about.summaryP2}
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {t.about.badges.map((badge, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Formal Education Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-accent-500" />
                <span>{t.about.educationTitle}</span>
              </h3>
              {t.about.education.map((edu, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h4 className="font-bold text-base text-slate-800 dark:text-slate-100">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400 font-medium">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-accent-600 dark:text-accent-400">
                    {edu.school}
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {edu.major}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Work & Project Experience Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2.5 mb-2">
              <Briefcase className="w-5 h-5 text-accent-500" />
              <span>{t.about.experienceTitle}</span>
            </h3>

            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 space-y-8">
              {t.about.experience.map((exp, index) => (
                <div key={index} className="relative pl-8">
                  <span
                    className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full ring-4 ring-slate-50 dark:ring-slate-950 ${
                      index === 0
                        ? "bg-accent-500"
                        : "bg-slate-400 dark:bg-slate-600"
                    }`}
                  ></span>
                  <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none hover:border-accent-500/50 transition-colors space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">
                          {exp.role}
                        </h4>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {exp.badge && (
                          <span className="hidden sm:inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {exp.badge}
                          </span>
                        )}
                        <span
                          className={`font-mono text-xs px-3 py-1 rounded-full font-medium ${
                            index === 0
                              ? "bg-accent-500/10 text-accent-600 dark:text-accent-400"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                      "{exp.description}"
                    </p>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 list-disc list-inside pt-1">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
