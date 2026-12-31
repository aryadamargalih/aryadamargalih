import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";

function AnimatedCounter({ value }) {
  const { lang } = useLang();
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";

  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return;
    let start;
    const duration = 900;

    const step = (timestamp) => {
      if (start === undefined) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };

    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {decimals
        ? count.toFixed(decimals).replace(".", lang === "id" ? "," : ".")
        : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default AnimatedCounter;
