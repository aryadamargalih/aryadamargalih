import { useState } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { GraduationCap, Clock, RotateCw } from "lucide-react";
import { education, profileCard } from "../data";

// polygon with the top-right and bottom-left corners cut at 45°
const CHAMFER = (c) =>
  `polygon(0 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% 100%, ${c}px 100%, 0 calc(100% - ${c}px))`;

// mirrored version for the back face (cuts top-left and bottom-right), so the
// silhouette matches what you'd really see from behind a flipped card
const CHAMFER_BACK = (c) =>
  `polygon(${c}px 0, 100% 0, 100% calc(100% - ${c}px), calc(100% - ${c}px) 100%, 0 100%, 0 ${c}px)`;

function About({ sectionRef }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const facts = profileCard.facts.filter((f) => f.value);

  // flip angle (0 → 180) + a little pointer tilt, all as motion values
  const rot = useMotionValue(0);
  const lift = useMotionValue(1);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltY = useSpring(px, { stiffness: 140, damping: 16 });
  const tiltX = useSpring(py, { stiffness: 140, damping: 16 });
  const rotateY = useTransform([rot, tiltY], ([a, b]) => a + b);
  // edge-on = darker faces, flat-on = bright
  const shade = useTransform(rot, (v) => {
    const r = (v * Math.PI) / 180;
    return Math.min(0.6, Math.abs(Math.sin(r)) * 0.7);
  });
  const shadowScale = useTransform(rot, (v) => {
    const r = (v * Math.PI) / 180;
    return 0.3 + 0.7 * Math.abs(Math.cos(r));
  });

  const flip = () => {
    const next = !flipped;
    setFlipped(next);
    if (reduce) {
      rot.set(next ? 180 : 0);
      return;
    }
    animate(rot, next ? 180 : 0, {
      type: "spring",
      stiffness: 38,
      damping: 9,
    });
    animate(lift, [1, 1.12, 1], { duration: 1, ease: "easeInOut" });
  };
  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    py.set(-((e.clientY - r.top) / r.height - 0.5) * 18);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const DEPTH = 7; // half of the card thickness in px
  const edgeZs = [-5.5, -3.3, -1.1, 1.1, 3.3, 5.5];

  return (
    <section id="about" ref={sectionRef} className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="font-mono text-sm text-[var(--accent)] mb-2">
            02 — about
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[300px_1fr] gap-12 md:gap-16 items-start">
          {/* chamfered flip card: portrait on the front, quick facts on the back */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative w-[250px] md:w-[290px] mx-auto md:mx-0 mb-14 md:mb-0"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full blur-3xl opacity-25 pointer-events-none"
              style={{ background: "var(--accent)" }}
            />

            {/* soft ground shadow that narrows when the card is edge-on */}
            <motion.div
              aria-hidden="true"
              className="absolute left-[12%] right-[12%] -bottom-7 h-5 rounded-full bg-black/60 blur-xl pointer-events-none"
              style={{ scaleX: shadowScale }}
            />

            <button
              type="button"
              onClick={flip}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              aria-pressed={flipped}
              aria-label={
                flipped
                  ? "Show photo side of the card"
                  : "Flip the card to see more about me"
              }
              className="relative block w-full aspect-[4/5] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4"
              style={{ perspective: 900 }}
            >
              <motion.div
                className="absolute inset-0"
                style={{
                  transformStyle: "preserve-3d",
                  rotateY,
                  rotateX: tiltX,
                  scale: lift,
                }}
              >
                {/* EDGE: stacked slices give the card real thickness */}
                {edgeZs.map((z) => (
                  <div
                    key={z}
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      clipPath: CHAMFER(56),
                      transform: `translateZ(${z}px)`,
                      background:
                        "color-mix(in srgb, var(--accent) 60%, black)",
                    }}
                  />
                ))}

                {/* FRONT */}
                <div
                  className="absolute inset-0 bg-[var(--accent)]"
                  style={{
                    clipPath: CHAMFER(56),
                    transform: `translateZ(${DEPTH}px)`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <div
                    className="absolute inset-[2px] bg-[var(--bg)]"
                    style={{ clipPath: CHAMFER(55) }}
                  >
                    <img
                      src="./profile.jpeg"
                      alt="Portrait of Arya Damar Galih"
                      width="720"
                      height="960"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-[50%_45%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(135deg, rgb(var(--accent-rgb) / .25), transparent 45%)",
                      }}
                    />
                  </div>
                  <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: shade }}
                  />
                </div>

                {/* BACK */}
                <div
                  className="absolute inset-0 bg-[var(--accent)]"
                  style={{
                    clipPath: CHAMFER_BACK(56),
                    transform: `rotateY(180deg) translateZ(${DEPTH}px)`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  aria-hidden={!flipped}
                >
                  <div
                    className="absolute inset-[2px] text-left flex flex-col px-6 pt-11 pb-12"
                    style={{
                      clipPath: CHAMFER_BACK(55),
                      background:
                        "linear-gradient(145deg, color-mix(in srgb, var(--accent) 22%, var(--bg)), var(--bg) 60%)",
                    }}
                  >
                    <p className="font-mono text-[11px] text-[var(--accent)] mb-3">
                      {"// profile.json"}
                    </p>
                    <dl className="space-y-3.5 my-auto">
                      {facts.map((f) => (
                        <div key={f.label}>
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)]">
                            {f.label}
                          </dt>
                          <dd className="text-[13px] leading-tight">
                            {f.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: shade }}
                  />
                </div>
              </motion.div>
            </button>

            {/* floating cards fade out while the back side is showing */}
            <motion.div
              animate={{ opacity: flipped ? 0 : 1 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className="pointer-events-none"
            >
              <div
                className="glass absolute top-8 -left-6 md:-left-10 px-4 py-3 rounded-2xl"
                style={{
                  background: "color-mix(in srgb, var(--bg) 72%, transparent)",
                }}
              >
                <p className="font-display text-sm font-semibold leading-tight">
                  GPA 3.83
                </p>
                <p className="font-mono text-[11px] text-[var(--ink-dim)] mt-0.5">
                  Informatics Graduate
                </p>
              </div>

              <div
                className="glass absolute bottom-10 -right-6 md:-right-8 px-4 py-3 rounded-2xl"
                style={{
                  background: "color-mix(in srgb, var(--bg) 72%, transparent)",
                }}
              >
                <p className="font-display text-sm font-semibold leading-tight">
                  Laravel · React · Flutter
                </p>
                <p className="font-mono text-[11px] text-[var(--ink-dim)] mt-0.5">
                  Web &amp; mobile
                </p>
              </div>
            </motion.div>

            <p className="absolute -bottom-9 left-0 right-0 flex items-center justify-center gap-2 font-mono text-[11px] text-[var(--ink-dim)] pointer-events-none">
              <RotateCw size={12} className="text-[var(--accent)]" />
              {flipped ? "tap to flip back" : "tap card to flip"}
            </p>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4 text-[var(--ink-dim)] leading-relaxed mb-10"
            >
              <p>
                I&apos;m a recent Informatics graduate from Universitas Abdurrab
                (GPA 3.83) who builds web and mobile products end to end —
                Laravel and React on the web, Flutter on mobile.
              </p>
              <p>
                My main project is SmartMomss, a postpartum health platform that
                grew from a promotional site into a full web app with an AI
                layer, plus a companion mobile app. I also spent four months in
                the IT division of the Riau High Prosecutor&apos;s Office,
                working on servers, networking, and system documentation.
              </p>
              <p>
                I&apos;m looking for a full-time role where I can keep shipping
                real products and learn from an experienced team.
              </p>
            </motion.div>

            <p className="font-mono text-xs text-[var(--ink-dim)] mb-4">
              <span className="text-[var(--accent)]">$</span> cat education
            </p>
            <div className="space-y-4">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass relative rounded-3xl p-5 flex gap-4"
                >
                  <GraduationCap
                    size={20}
                    className="shrink-0 mt-0.5 text-[var(--accent)]"
                  />
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <h3 className="font-display text-base font-medium">
                        {item.degree}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 self-start font-mono text-xs px-2.5 py-1 rounded-full border border-[rgb(var(--tint)/0.15)] bg-[rgb(var(--tint)/0.05)] text-[var(--ink-dim)] whitespace-nowrap">
                        <Clock size={12} />
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--ink-dim)] mt-1">
                      {item.school}
                      {item.detail && (
                        <span className="text-[var(--accent)]">
                          {" "}
                          · {item.detail}
                        </span>
                      )}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
