import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineHome, HiOutlineArrowLeft } from "react-icons/hi2";

const NotFound = () => (
  <div
    className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    style={{ background: "var(--bg-base)" }}
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <p
        className="font-display font-black text-9xl leading-none gradient-text mb-4"
        style={{ display: "block" }}
      >
        404
      </p>
      <h1
        className="font-display font-bold text-2xl mb-3"
        style={{ color: "var(--text-primary)" }}
      >
        Page Not Found
      </h1>
      <p className="text-base mb-8 max-w-sm" style={{ color: "var(--text-secondary)" }}>
        Looks like this page went off to study somewhere else. Let's get you back on track.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/" className="btn-primary">
          <HiOutlineHome className="w-4 h-4" />
          Back to Home
        </Link>
        <button onClick={() => window.history.back()} className="btn-secondary">
          <HiOutlineArrowLeft className="w-4 h-4" />
          Go Back
        </button>
      </div>
    </motion.div>
  </div>
);

export default NotFound;
