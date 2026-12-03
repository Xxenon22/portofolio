import { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertTriangle, Info, ExternalLink } from "lucide-react";
import { GithubIcon, WhatsappIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

function Contact() {
  const { showToast } = useTheme();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: t.contact.form.subjects[0],
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateField = (name, value) => {
    let error = "";
    if (name === "name") {
      if (value.trim().length < 3) {
        error = t.contact.errors.name;
      }
    } else if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value.trim())) {
        error = t.contact.errors.email;
      }
    } else if (name === "message") {
      if (value.trim().length < 15) {
        error = t.contact.errors.message;
      }
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus) setSubmitStatus(null);

    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const buildMailtoHref = () => {
    const selectedSubject = formData.subject || t.contact.form.subjects[0];
    const subjectText = encodeURIComponent(
      `[Portfolio] ${selectedSubject} - ${formData.name.trim() || "Visitor"}`
    );
    const bodyText = encodeURIComponent(
      `Nama: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nSubjek: ${selectedSubject}\n\nPesan:\n${formData.message.trim()}`
    );
    return `mailto:anantagiga2215@gmail.com?subject=${subjectText}&body=${bodyText}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameErr = validateField("name", formData.name);
    const emailErr = validateField("email", formData.email);
    const messageErr = validateField("message", formData.message);

    const newErrors = {
      name: nameErr,
      email: emailErr,
      message: messageErr,
    };

    setErrors(newErrors);

    if (nameErr || emailErr || messageErr) {
      showToast(t.contact.toastError, "error");
      return;
    }

    const selectedSubject = formData.subject || t.contact.form.subjects[0];
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("email", formData.email.trim());
      payload.append("subject", selectedSubject);
      payload.append("message", formData.message.trim());
      payload.append("_subject", `[Portfolio] ${selectedSubject} - ${formData.name.trim()}`);
      payload.append("_template", "table");
      payload.append("_captcha", "false");

      const response = await fetch(
        "https://formsubmit.co/ajax/anantagiga2215@gmail.com",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: payload,
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === "true" || data.success === true)) {
        setFormData({
          name: "",
          email: "",
          subject: t.contact.form.subjects[0],
          message: "",
        });
        setErrors({});
        setSubmitStatus({
          type: "success",
          title: t.contact.successBannerTitle,
          detail: t.contact.toastSuccess,
        });
        showToast(t.contact.toastSuccess, "success");
        return;
      }

      if (
        typeof data.message === "string" &&
        data.message.toLowerCase().includes("activat")
      ) {
        setSubmitStatus({
          type: "activation",
          title: t.contact.activationBannerTitle,
          detail: t.contact.activationBannerDesc,
        });
        showToast(t.contact.toastActivationNeeded, "info");
        return;
      }

      throw new Error(data.message || "Request failed");
    } catch (err) {
      setSubmitStatus({
        type: "error",
        title: t.contact.errorBannerTitle,
        detail:
          err?.message && err.message !== "Request failed"
            ? `${t.contact.toastSendFailed} (${err.message})`
            : t.contact.toastSendFailed,
      });
      showToast(t.contact.toastSendFailed, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="kontak"
      className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-slate-900/30 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs sm:text-sm uppercase tracking-wider text-accent-600 dark:text-accent-400 font-semibold">
                {t.contact.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
                {t.contact.heading}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
                {t.contact.description}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Email Card */}
              <a
                href={`mailto:${t.contact.emailValue}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none hover:border-accent-500/50 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-accent-500/15 text-accent-600 dark:text-accent-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono">
                    {t.contact.emailLabel}
                  </p>
                  <p className="font-semibold text-sm sm:text-base group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                    {t.contact.emailValue}
                  </p>
                </div>
              </a>

              {/* Phone / WhatsApp Card */}
              <a
                href="https://wa.me/6285891178649"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none hover:border-accent-500/50 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-accent-500/15 text-accent-600 dark:text-accent-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono">
                    {t.contact.phoneLabel}
                  </p>
                  <p className="font-semibold text-sm sm:text-base group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                    {t.contact.phoneValue}
                  </p>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
                <div className="w-11 h-11 rounded-xl bg-accent-500/15 text-accent-600 dark:text-accent-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono">
                    {t.contact.locationLabel}
                  </p>
                  <p className="font-semibold text-sm sm:text-base">
                    {t.contact.locationValue}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links from CV */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/Xxenon22"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-accent-500 hover:text-accent-500 transition-all cursor-pointer flex items-center gap-2"
                aria-label="GitHub"
                title="GitHub: Xxenon22"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/giga_aja?hvrq=MWQ3ZzdveDc0ZGQ4ZA=="
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-accent-500 hover:text-accent-500 transition-all cursor-pointer flex items-center gap-2"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/giga-felicia-ananta-599587302/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-accent-500 hover:text-accent-500 transition-all cursor-pointer flex items-center gap-2"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/6285891178649"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-accent-500 hover:text-accent-500 transition-all cursor-pointer flex items-center gap-2"
                aria-label="WhatsApp"
                title="WhatsApp: +62 858-9117-8649"
              >
                <WhatsappIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Interactive Contact Form with Real-Time Validation */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Nama */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                    {t.contact.form.nameLabel} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.contact.form.namePlaceholder}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 transition-all ${errors.name
                      ? "border-rose-500 focus:ring-rose-500"
                      : "border-slate-300 dark:border-slate-700 focus:ring-accent-500"
                      }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-500 mt-1.5 font-medium">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                    {t.contact.form.emailLabel} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.contact.form.emailPlaceholder}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 transition-all ${errors.email
                      ? "border-rose-500 focus:ring-rose-500"
                      : "border-slate-300 dark:border-slate-700 focus:ring-accent-500"
                      }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-500 mt-1.5 font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Topik / Subjek */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-1.5">
                  {t.contact.form.subjectLabel}
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={
                    t.contact.form.subjects.includes(formData.subject)
                      ? formData.subject
                      : t.contact.form.subjects[0]
                  }
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 transition-all text-slate-800 dark:text-slate-100"
                >
                  {t.contact.form.subjects.map((sub, idx) => (
                    <option key={idx} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pesan */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label htmlFor="message" className="block text-sm font-medium">
                    {t.contact.form.messageLabel} <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-xs font-mono text-slate-400">
                    {formData.message.length} / 500
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={500}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.contact.form.messagePlaceholder}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm focus:outline-none focus:ring-2 transition-all resize-none ${errors.message
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-slate-300 dark:border-slate-700 focus:ring-accent-500"
                    }`}
                />
                {errors.message && (
                  <p className="text-xs text-rose-500 mt-1.5 font-medium">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Inline Status Banner */}
              {submitStatus && (
                <div
                  role="status"
                  className={`p-4 rounded-xl border text-xs sm:text-sm space-y-2 ${
                    submitStatus.type === "success"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                      : submitStatus.type === "activation"
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300"
                      : "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {submitStatus.type === "success" ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    ) : submitStatus.type === "activation" ? (
                      <Info className="w-5 h-5 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p className="font-semibold">{submitStatus.title}</p>
                      <p className="opacity-90 leading-relaxed">{submitStatus.detail}</p>
                      {(submitStatus.type === "error" ||
                        submitStatus.type === "activation") && (
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 mt-1.5 font-semibold underline hover:opacity-80"
                        >
                          <span>{t.contact.mailtoFallbackBtn}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-semibold text-sm accent-shadow transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.contact.form.submittingBtn}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t.contact.form.submitBtn}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
