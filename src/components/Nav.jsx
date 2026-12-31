import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLang } from "../i18n/LanguageContext";

const PILL_SPRING = { type: "spring", stiffness: 380, damping: 32 };
const NAV_ITEMS = ["home", "about", "skills", "portfolio", "experience", "contact"];

function Nav({
  activeSection,
  isMenuOpen,
  setIsMenuOpen,
  scrollToSection,
  scrollProgress,
  theme,
  toggleTheme,
}) {
  const { t } = useLang();
  return (
    <nav className="fixed inset-x-0 top-3 z-40 px-4">
      <div
        className={`glass relative max-w-6xl mx-auto overflow-hidden transition-[border-radius] duration-300 ${
          isMenuOpen ? "rounded-3xl" : "rounded-full"
        }`}
      >
        <div className="px-6">
          <div className="flex justify-between items-center h-14">
            <div className="font-mono text-sm text-[var(--ink)]">
              <span className="text-[var(--accent)]">&lt;</span>ADG
              <span className="text-[var(--accent)]">/&gt;</span>
            </div>

            <div className="hidden md:flex items-center gap-1 font-mono text-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item);
                  }}
                  href={`#${item}`}
                  className={`relative cursor-pointer px-4 py-1.5 rounded-full transition-colors duration-200 ${
                    activeSection === item
                      ? "text-[var(--accent)]"
                      : "text-[var(--ink-dim)] hover:text-[var(--ink)]"
                  }`}
                >
                  {activeSection === item && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={PILL_SPRING}
                      className="absolute inset-0 rounded-full bg-[rgb(var(--tint)/0.10)] shadow-[inset_0_1px_0_var(--glass-hl)]"
                    />
                  )}
                  <span className="relative z-10">{t(`nav.${item}`)}</span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
              <button
                className="md:hidden text-[var(--ink)]"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={t("nav.menu")}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="px-4 pb-4 space-y-1 font-mono text-sm">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item}
                    onClick={() => scrollToSection(item)}
                    href={`#${item}`}
                    className={`relative block py-2 px-4 rounded-full cursor-pointer transition-colors ${
                      activeSection === item
                        ? "text-[var(--accent)]"
                        : "text-[var(--ink-dim)]"
                    }`}
                  >
                    {activeSection === item && (
                      <motion.span
                        layoutId="nav-pill-mobile"
                        transition={PILL_SPRING}
                        className="absolute inset-0 rounded-full bg-[rgb(var(--tint)/0.10)]"
                      />
                    )}
                    <span className="relative z-10">{t(`nav.${item}`)}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className="absolute bottom-0 left-0 h-[2px] bg-[var(--accent)] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </nav>
  );
}

export default Nav;
