import TypingRole from "./TypingRole";
import { ArrowRight, Terminal, Copy } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

function Hero() {
  const { showToast } = useTheme();
  const { t, language } = useLanguage();

  const handleCopy = () => {
    const textToCopy = "gigaananta.netlify.app";
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        showToast(t.hero.copyLinkToast, "success");
      })
      .catch(() => {
        const tempInput = document.createElement("input");
        tempInput.value = textToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast(t.hero.copyLinkToast, "success");
      });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/30 text-accent-700 dark:text-accent-400 text-xs sm:text-sm font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-500"></span>
              </span>
              {t.hero.statusBadge}
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <p className="font-mono text-sm sm:text-base text-accent-600 dark:text-accent-400 font-medium">
                {t.hero.greeting}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-slate-900 dark:text-slate-100">
                {t.hero.title1} <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-600 to-accent-500 dark:from-accent-500 dark:to-accent-400">
                  {t.hero.title2}
                </span>
              </h1>
            </div>

            {/* Dynamic Typing Role */}
            <TypingRole key={language} roles={t.hero.roles} />

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {t.hero.description}
            </p>

            {/* Interactive CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#proyek"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-semibold text-sm sm:text-base accent-shadow transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{t.hero.btnProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base border border-slate-300 dark:border-slate-700 shadow-xs dark:shadow-none transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-accent-500" />
                <span>{t.hero.btnDiscuss}</span>
              </a>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-accent-600 dark:hover:text-accent-400 font-mono text-xs sm:text-sm transition-colors cursor-pointer"
                title="Salin Tautan"
              >
                <Copy className="w-4 h-4" />
                <span>gigaananta.netlify.app</span>
              </button>
            </div>
          </div>

          {/* Right Visual: Interactive System Terminal Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-900 dark:bg-slate-900/90 border border-slate-800 shadow-xl shadow-slate-900/15 dark:shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {t.hero.terminal.title}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent-500/20 text-accent-400">
                  {t.hero.terminal.online}
                </span>
              </div>

              {/* Terminal Body */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-3 text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="text-accent-400">$</span>
                  <span>{t.hero.terminal.commandWhoami}</span>
                </div>
                <div className="pl-4 text-slate-400 space-y-1">
                  <p>
                    <span className="text-slate-200">
                      {t.hero.terminal.nameLabel}{" "}
                    </span>
                    {t.hero.terminal.nameValue}
                  </p>
                  <p>
                    <span className="text-slate-200">
                      {t.hero.terminal.focusLabel}{" "}
                    </span>
                    {t.hero.terminal.focusValue}
                  </p>
                  <p>
                    <span className="text-slate-200">
                      {t.hero.terminal.locationLabel}{" "}
                    </span>
                    {t.hero.terminal.locationValue}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <span className="text-accent-400">$</span>
                  <span>{t.hero.terminal.commandPm2}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-200">{t.hero.terminal.service1Name}</span>
                    <span className="text-emerald-400">{t.hero.terminal.service1Status}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-200">{t.hero.terminal.service2Name}</span>
                    <span className="text-emerald-400">{t.hero.terminal.service2Status}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-200">{t.hero.terminal.service3Name}</span>
                    <span className="text-emerald-400">{t.hero.terminal.service3Status}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800">
                  <span>{t.hero.terminal.stackInfo}</span>
                  <span className="text-accent-400 animate-pulse">
                    {t.hero.terminal.ready}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
