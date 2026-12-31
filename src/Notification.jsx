import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, X } from "lucide-react";
import { useLang } from "./i18n/LanguageContext";

const Notification = ({ message, type, isVisible, onClose }) => {
  const { t } = useLang();
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          className="fixed top-4 right-4 z-50"
        >
          <div
            className="glass relative p-4 rounded-2xl flex items-center gap-3 min-w-[320px] font-mono text-sm"
            style={{
              borderColor: type === "success" ? "var(--accent)" : "var(--danger)",
            }}
          >
            {type === "success" ? (
              <CheckCircle className="w-5 h-5 text-[var(--accent)] shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-[var(--danger)] shrink-0" />
            )}
            <p className="text-[var(--ink)] flex-1">{message}</p>
            <button
              onClick={onClose}
              className="p-1 hover:bg-[rgb(var(--tint)/0.10)] rounded-full transition-colors"
              aria-label={t("notif.close")}
            >
              <X className="w-4 h-4 text-[var(--ink-dim)]" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;
