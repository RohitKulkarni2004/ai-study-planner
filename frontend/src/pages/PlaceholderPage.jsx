import { motion } from "framer-motion";
import { HiOutlineWrenchScrewdriver } from "react-icons/hi2";

const PlaceholderPage = ({ title = "Coming Soon", description = "This feature is being built and will be available in an upcoming phase." }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
        style={{ background: "rgba(99,102,241,0.08)" }}
      >
        <HiOutlineWrenchScrewdriver className="w-10 h-10" style={{ color: "#6366f1" }} />
      </div>
      <h1 className="font-display font-bold text-2xl mb-3" style={{ color: "var(--text-primary)" }}>
        {title}
      </h1>
      <p className="text-sm max-w-sm" style={{ color: "var(--text-secondary)" }}>
        {description}
      </p>
      <span className="badge badge-brand mt-5 inline-flex">In Development</span>
    </motion.div>
  </div>
);

export default PlaceholderPage;
