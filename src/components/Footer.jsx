import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs">{t.footer.copyright}</p>
        <p className="text-xs">
          {t.footer.systemStatusLabel}{" "}
          <span className="text-accent-500 font-semibold">
            {t.footer.systemStatusValue}
          </span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
