import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  Smartphone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projects } from "../data";
import { useLang } from "../i18n/LanguageContext";

const STATUS_STYLES = {
  live: "border-[var(--accent)]/50 bg-[var(--accent)]/15 text-[var(--accent)]",
  "in progress": "border-[rgb(var(--tint)/0.15)] bg-[rgb(var(--tint)/0.05)] text-[var(--ink-dim)]",
  completed: "border-[rgb(var(--tint)/0.15)] bg-[rgb(var(--tint)/0.05)] text-[var(--ink-dim)]",
};

function ProjectGallery({ images, title }) {
  const { t } = useLang();
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 260, behavior: "smooth" });
  };

  return (
    <div className="relative w-full h-full">
      <div
        ref={scrollRef}
        className="relative w-full h-full flex items-center gap-6 px-8 overflow-x-auto snap-x snap-mandatory no-scrollbar"
      >
        {/* soft accent glow behind the gallery */}
        <div
          className="absolute w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ background: "var(--accent)" }}
        />
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${title} screenshot ${i + 1}`}
            loading="lazy"
            decoding="async"
            className="relative shrink-0 snap-center max-h-[85%] w-auto rounded-2xl border border-[rgb(var(--tint)/0.20)] shadow-2xl"
          />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={() => scroll(-1)}
            aria-label={t("projects.prev")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full glass-sm flex items-center justify-center hover:text-[var(--accent)]"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label={t("projects.next")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full glass-sm flex items-center justify-center hover:text-[var(--accent)]"
          >
            <ChevronRight size={18} />
          </button>
          <span className="absolute top-2 right-2 z-20 font-mono text-[10px] px-1.5 py-0.5 rounded-full glass-sm text-[var(--ink-dim)]">
            {t("projects.shots", { n: images.length })}
          </span>
        </>
      )}
    </div>
  );
}

function Portfolio({ sectionRef }) {
  const { t, tr } = useLang();
  return (
    <section id="portfolio" ref={sectionRef} className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="font-mono text-sm text-[var(--accent)] mb-2">
            {t("projects.eyebrow")}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            {t("projects.title")}
          </h2>
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, index) => {
            const hasLink = project.link && project.link !== "#";
            const hasCode = project.github && project.github !== "#";
            const showVisit = project.status === "live" && hasLink;
            return (
            <div
              key={index}
              className="glass glass-hover group relative rounded-3xl overflow-hidden md:grid md:grid-cols-[1fr_1.2fr]"
            >
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-[var(--ink-dim)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-mono text-xs px-2.5 py-0.5 rounded-full border ${
                        STATUS_STYLES[project.status] ??
                        STATUS_STYLES["in progress"]
                      }`}
                    >
                      {t(`status.${project.status}`)}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium mb-3">
                    {project.title}
                  </h3>
                  <p className="text-[var(--ink-dim)] text-sm mb-6">
                    {tr(project.description)}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="font-mono text-xs px-3 py-1 border border-[rgb(var(--tint)/0.15)] bg-[rgb(var(--tint)/0.05)] rounded-full text-[var(--ink-dim)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {hasCode && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-[var(--ink-dim)] hover:text-[var(--accent)] transition-colors"
                      >
                        <Github size={16} /> {t("projects.code")}
                      </a>
                    )}
                    {showVisit && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-[var(--ink-dim)] hover:text-[var(--accent)] transition-colors"
                      >
                        <ExternalLink size={16} /> {t("projects.visit")}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className={`relative ${project.imageFit === "contain" ? "aspect-[4/5]" : "aspect-video"} md:aspect-auto md:max-h-[400px] overflow-hidden bg-[var(--inset)] border-t md:border-t-0 md:border-l border-[rgb(var(--tint)/0.10)]`}>
                {project.images?.length ? (
                  <ProjectGallery images={project.images} title={project.title} />
                ) : project.image ? (
                  project.imageFit === "contain" ? (
                    <div className="relative w-full h-full flex items-center justify-center p-8 overflow-hidden">
                      {/* soft accent glow behind the mockup */}
                      <div
                        className="absolute w-64 h-64 rounded-full blur-3xl opacity-25 pointer-events-none"
                        style={{ background: "var(--accent)" }}
                      />
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="relative max-h-full w-auto rounded-2xl border border-[rgb(var(--tint)/0.20)] shadow-2xl transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1"
                      />
                    </div>
                  ) : (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d]/90 via-[#0a0b0d]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </>
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Smartphone
                      className="w-12 h-12 text-[rgb(var(--tint)/0.20)]"
                      strokeWidth={1.2}
                    />
                  </div>
                )}
                {showVisit && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 left-4 flex items-center gap-1.5 font-mono text-xs text-[#f5a623] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                  >
                    {t("projects.view")} <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
