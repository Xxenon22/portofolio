import { useTheme } from "../context/ThemeContext";
import { CheckCircle, AlertCircle, Palette } from "lucide-react";

function ToastContainer() {
  const { toasts } = useTheme();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0">
      {toasts.map((toast) => {
        let style =
          "bg-white/95 dark:bg-slate-800/95 text-slate-800 dark:text-white border-accent-500/40 dark:border-accent-500/50";
        let Icon = Palette;
        let iconColor = "text-accent-600 dark:text-accent-400";

        if (toast.type === "success") {
          style =
            "bg-white/95 dark:bg-slate-800/95 text-slate-800 dark:text-white border-emerald-500/40 dark:border-emerald-500/50";
          Icon = CheckCircle;
          iconColor = "text-emerald-600 dark:text-emerald-400";
        } else if (toast.type === "error") {
          style =
            "bg-white/95 dark:bg-slate-800/95 text-slate-800 dark:text-white border-rose-500/40 dark:border-rose-500/50";
          Icon = AlertCircle;
          iconColor = "text-rose-600 dark:text-rose-400";
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-xl border backdrop-blur-md shadow-xl dark:shadow-2xl text-sm font-medium transform transition-all duration-300 animate-in fade-in slide-in-from-bottom-3 ${style}`}
          >
            <Icon className={`w-5 h-5 shrink-0 ${iconColor}`} />
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}

export default ToastContainer;
