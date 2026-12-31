import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

function Contact({
  sectionRef,
  formData,
  handleChange,
  handleSubmit,
  isSubmitting,
}) {
  const { t } = useLang();
  return (
    <section id="contact" ref={sectionRef} className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="font-mono text-sm text-[var(--accent)] mb-2">
            {t("contact.eyebrow")}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            {t("contact.title")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs text-[var(--ink-dim)] mb-2"
              >
                {t("contact.name")}
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t("contact.namePh")}
                className="glass-input w-full placeholder:text-[var(--ink-dim)]"
                required
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs text-[var(--ink-dim)] mb-2"
              >
                {t("contact.email")}
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t("contact.emailPh")}
                className="glass-input w-full placeholder:text-[var(--ink-dim)]"
                required
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs text-[var(--ink-dim)] mb-2"
              >
                {t("contact.message")}
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t("contact.messagePh")}
                rows={5}
                className="glass-input w-full resize-none placeholder:text-[var(--ink-dim)]"
                required
                disabled={isSubmitting}
              />
            </div>
            {/* honeypot field for spam bots (hidden from people) */}
            <input
              type="text"
              name="_gotcha"
              value={formData._gotcha}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              className="glass-accent justify-center px-6 py-3 font-medium rounded-full disabled:opacity-50"
              disabled={isSubmitting}
            >
              {isSubmitting ? t("contact.sending") : t("contact.send")}
            </button>
          </form>

          <div className="space-y-4">
            <div className="flex items-center gap-4 glass relative p-5 rounded-3xl">
              <Mail className="w-5 h-5 text-[var(--accent)]" />
              <div>
                <p className="font-mono text-xs text-[var(--ink-dim)]">
                  {t("contact.email")}
                </p>
                <p className="text-sm">damararya344@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 glass relative p-5 rounded-3xl">
              <MapPin className="w-5 h-5 text-[var(--accent)]" />
              <div>
                <p className="font-mono text-xs text-[var(--ink-dim)]">
                  {t("contact.location")}
                </p>
                <p className="text-sm">Medan, Indonesia</p>
              </div>
            </div>
            <div className="flex gap-3 glass relative p-5 rounded-3xl">
              <a
                href="https://github.com/aryadamargalih/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("contact.github")}
                className="glass-sm glass-hover relative w-10 h-10 flex items-center justify-center rounded-full hover:text-[var(--accent)]"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/arya-damar-191229300/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("contact.linkedin")}
                className="glass-sm glass-hover relative w-10 h-10 flex items-center justify-center rounded-full hover:text-[var(--accent)]"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=damararya344@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("contact.mail")}
                className="glass-sm glass-hover relative w-10 h-10 flex items-center justify-center rounded-full hover:text-[var(--accent)]"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
