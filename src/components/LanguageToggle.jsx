import { useLang } from "../i18n/LanguageContext";

function LanguageToggle({ className = "" }) {
  const { lang, setLanguage, t } = useLang();
  const next = lang === "en" ? "id" : "en";

  return (
    <button
      type="button"
      onClick={() => setLanguage(next)}
      aria-label={t("lang.aria")}
      className={`glass-sm glass-hover relative inline-flex items-center h-9 rounded-full p-1 font-mono text-[11px] ${className}`}
    >
      {["en", "id"].map((l) => (
        <span
          key={l}
          className={`px-2.5 py-1 rounded-full transition-colors duration-200 ${
            lang === l
              ? "bg-[var(--accent)] text-[#0b0d12] font-semibold"
              : "text-[var(--ink-dim)]"
          }`}
        >
          {l.toUpperCase()}
        </span>
      ))}
    </button>
  );
}

export default LanguageToggle;
