function Footer() {
  return (
    <footer className="py-8 border-t border-[rgb(var(--tint)/0.10)] relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-xs text-[var(--ink-dim)]">
          © {new Date().getFullYear()} Arya Damar Galih
        </p>
        <p className="font-mono text-xs text-[var(--ink-dim)]">
          Built with React · Tailwind · Framer Motion
        </p>
      </div>
    </footer>
  );
}

export default Footer;
