import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, Languages } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${isScrolled
          ? "bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl border-slate-200/80 dark:border-slate-800/80 shadow-sm"
          : "border-transparent bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-accent-500/15 border border-accent-500/30 flex items-center justify-center text-accent-600 dark:text-accent-400 font-mono font-bold text-lg group-hover:scale-105 transition-transform">
              &lt;/&gt;
            </div>
            <span className="font-bold text-lg tracking-tight">
              Giga<span className="text-accent-500">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a
              href="#tentang"
              className="text-slate-600 dark:text-slate-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
            >
              {t.navbar.about}
            </a>
            <a
              href="#keahlian"
              className="text-slate-600 dark:text-slate-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
            >
              {t.navbar.skills}
            </a>
            <a
              href="#proyek"
              className="text-slate-600 dark:text-slate-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
            >
              {t.navbar.projects}
            </a>
            <a
              href="#kontak"
              className="text-slate-600 dark:text-slate-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
            >
              {t.navbar.contact}
            </a>
          </nav>

          {/* Controls: Language, Accent Color Switcher, Dark/Light Toggle & Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Language Switcher Pill */}
            <div
              className="flex items-center bg-slate-200/70 dark:bg-slate-800/80 backdrop-blur-md p-1 rounded-full border border-slate-300/60 dark:border-slate-700/60 text-xs font-mono font-semibold"
              title="Ganti Bahasa / Switch Language"
            >
              <button
                onClick={() => setLanguage("id")}
                className={`px-2 py-1 rounded-full transition-all cursor-pointer ${language === "id"
                    ? "bg-accent-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                aria-label="Bahasa Indonesia"
              >
                ID
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 rounded-full transition-all cursor-pointer ${language === "en"
                    ? "bg-accent-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                aria-label="English"
              >
                EN
              </button>
            </div>

            {/* Dark/Light Theme Toggle */}
            <button
              onClick={toggleTheme}
              title={t.navbar.themeSwitch}
              className="p-2.5 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-accent-500/15 hover:text-accent-600 dark:hover:text-accent-400 border border-slate-300/60 dark:border-slate-700/60 transition-all cursor-pointer"
              aria-label={t.navbar.themeSwitch}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-300/60 dark:border-slate-700/60 cursor-pointer"
              aria-label={t.navbar.mobileMenu}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-2">
          <a
            href="#tentang"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-accent-500/10 hover:text-accent-500 transition-colors"
          >
            {t.navbar.aboutMobile}
          </a>
          <a
            href="#keahlian"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-accent-500/10 hover:text-accent-500 transition-colors"
          >
            {t.navbar.skillsMobile}
          </a>
          <a
            href="#proyek"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-accent-500/10 hover:text-accent-500 transition-colors"
          >
            {t.navbar.projectsMobile}
          </a>
          <a
            href="#kontak"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-xl text-base font-medium hover:bg-accent-500/10 hover:text-accent-500 transition-colors"
          >
            {t.navbar.contactMobile}
          </a>

          {/* Mobile Language Switcher Row */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between px-4">
            <span className="text-xs text-slate-500 flex items-center gap-1.5 font-mono">
              <Languages className="w-4 h-4" />
              <span>Bahasa / Language:</span>
            </span>
            <div className="flex items-center gap-1 bg-slate-200/70 dark:bg-slate-800/80 p-1 rounded-full text-xs font-mono font-semibold">
              <button
                onClick={() => setLanguage("id")}
                className={`px-3 py-1 rounded-full transition-all ${language === "id"
                    ? "bg-accent-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                  }`}
              >
                Indonesia
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-full transition-all ${language === "en"
                    ? "bg-accent-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                  }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
