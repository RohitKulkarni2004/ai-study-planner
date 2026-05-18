import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  HiOutlineSparkles,
  HiOutlineCalendarDays,
  HiOutlineChartBarSquare,
  HiOutlineLightBulb,
  HiOutlineClock,
  HiOutlineDocumentText,
  HiOutlineArrowRight,
  HiOutlineBoltSlash,
  HiOutlineCheckCircle,
  HiOutlineAcademicCap,
  HiOutlineRocketLaunch,
} from "react-icons/hi2";
import { cn } from "../utils/cn";
import Logo from "../components/ui/Logo";
import ThemeToggle from "../components/ui/ThemeToggle";
import useAuthStore from "../store/authStore";

// ─── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: HiOutlineCalendarDays,
    title: "Smart Schedule Builder",
    description:
      "Automatically generate optimized study schedules based on your deadlines, subjects, and peak productivity hours.",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.08)",
  },
  {
    icon: HiOutlineSparkles,
    title: "AI Study Recommendations",
    description:
      "Get personalized study suggestions powered by AI. Know exactly what to study next for maximum retention.",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.08)",
  },
  {
    icon: HiOutlineChartBarSquare,
    title: "Progress Analytics",
    description:
      "Visualize your study patterns, track productivity trends, and monitor your academic performance over time.",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.08)",
  },
  {
    icon: HiOutlineClock,
    title: "Pomodoro Focus Timer",
    description:
      "Built-in Pomodoro timer with custom intervals. Stay in the zone and get more done in less time.",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
  },
  {
    icon: HiOutlineDocumentText,
    title: "Smart Notes",
    description:
      "Organize notes by subject, tag and search across all your notes instantly. Never lose an idea again.",
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
  },
  {
    icon: HiOutlineLightBulb,
    title: "Daily Study Insights",
    description:
      "Receive smart reminders, revision nudges, and subject priority recommendations tailored just for you.",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.08)",
  },
];

const stats = [
  { value: "50K+", label: "Active Students" },
  { value: "94%",  label: "Improved Grades" },
  { value: "3.2x", label: "Productivity Boost" },
  { value: "4.9★", label: "Student Rating" },
];

const steps = [
  {
    step: "01",
    title: "Set Up Your Profile",
    description: "Tell us your subjects, goals, and available study time.",
    icon: HiOutlineAcademicCap,
  },
  {
    step: "02",
    title: "Let AI Plan For You",
    description: "Our AI builds a personalized schedule optimized for your success.",
    icon: HiOutlineSparkles,
  },
  {
    step: "03",
    title: "Study Smarter, Not Harder",
    description: "Follow your plan, track progress, and hit your academic goals.",
    icon: HiOutlineRocketLaunch,
  },
];

// ─── Floating Card ────────────────────────────────────────────────────────────

const FloatingCard = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    className={cn("glass-card p-4", className)}
  >
    {children}
  </motion.div>
);

// ─── Feature Card ─────────────────────────────────────────────────────────────

const FeatureCard = ({ feature, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay: index * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    whileHover={{ y: -4, transition: { duration: 0.2 } }}
    className="glass-card p-6 cursor-default group"
  >
    <div
      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform
                 group-hover:scale-110 duration-200"
      style={{ background: feature.bg }}
    >
      <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
    </div>
    <h3
      className="font-display font-semibold text-base mb-2 leading-snug"
      style={{ color: "var(--text-primary)" }}
    >
      {feature.title}
    </h3>
    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
      {feature.description}
    </p>
  </motion.div>
);

// ─── Home Page ────────────────────────────────────────────────────────────────

const Home = () => {
  const { isAuthenticated } = useAuthStore();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      className="min-h-screen font-body"
      style={{ background: "var(--bg-base)" }}
    >
      {/* ── Background Effects ───────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Gradient mesh */}
        <div
          className="absolute inset-0 opacity-40 dark:opacity-60"
          style={{
            background:
              "radial-gradient(at 15% 25%, rgba(99,102,241,0.18) 0%, transparent 50%), " +
              "radial-gradient(at 85% 75%, rgba(139,92,246,0.15) 0%, transparent 50%), " +
              "radial-gradient(at 55% 5%, rgba(6,182,212,0.10) 0%, transparent 40%)",
          }}
        />
        {/* Floating orbs */}
        <div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-8 animate-float dark:opacity-15"
          style={{
            background: "radial-gradient(circle, #6366f1 0%, transparent 70%)",
            top: "5%", left: "0%",
            animationDelay: "0s",
          }}
        />
        <div
          className="absolute w-80 h-80 rounded-full blur-3xl opacity-6 animate-float dark:opacity-12"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
            bottom: "20%", right: "-5%",
            animationDelay: "3s",
          }}
        />
      </div>

      {/* ── Navbar ──────────────────────────────────────────────────── */}
      <header
        className="relative z-20 flex items-center justify-between px-6 md:px-12 py-5
                   border-b"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderColor: "var(--border)",
        }}
      >
        <Logo size="md" />

        <nav className="hidden md:flex items-center gap-1">
          {["Features", "How It Works", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--bg-overlay)]"
              style={{ color: "var(--text-secondary)" }}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn-primary text-sm">
              Go to Dashboard
              <HiOutlineArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-sm hidden sm:inline-flex">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary text-sm">
                Get Started Free
              </Link>
            </>
          )}
        </div>
      </header>

      {/* ── Hero Section ─────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative z-10 pt-20 pb-16 md:pt-28 md:pb-24 px-6 md:px-12">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-5xl mx-auto text-center">

          {/* Label pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
            style={{
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.2)",
              color: "#6366f1",
            }}
          >
            <HiOutlineSparkles className="w-4 h-4" />
            AI-Powered Study Planner — Now Available
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-5xl md:text-7xl leading-[1.05] mb-6 text-balance"
            style={{ color: "var(--text-primary)" }}
          >
            Study Smarter with{" "}
            <span
              className="gradient-text"
              style={{ display: "inline-block" }}
            >
              AI-Powered
            </span>
            <br />
            Planning
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 text-balance"
            style={{ color: "var(--text-secondary)" }}
          >
            Organize schedules, track tasks, and get personalized AI recommendations
            to maximize your academic performance — all in one beautiful app.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link to="/register" className="btn-primary text-base px-7 py-3.5 w-full sm:w-auto">
              <HiOutlineRocketLaunch className="w-5 h-5" />
              Start Planning for Free
            </Link>
            <Link to="/login" className="btn-secondary text-base px-7 py-3.5 w-full sm:w-auto">
              Sign In
              <HiOutlineArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-5 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            {["No credit card required", "Free forever plan", "5-minute setup"].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <HiOutlineCheckCircle className="w-4 h-4 text-emerald-500" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Hero Dashboard Preview ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="relative max-w-4xl mx-auto mt-16"
        >
          {/* Glow */}
          <div
            className="absolute inset-x-10 top-0 h-1 rounded-full opacity-60"
            style={{
              background: "linear-gradient(90deg, transparent, #6366f1, #8b5cf6, transparent)",
            }}
          />

          {/* Dashboard mockup */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(99,102,241,0.1)",
            }}
          >
            {/* Window chrome */}
            <div
              className="flex items-center gap-2 px-5 py-3.5 border-b"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-elevated)",
              }}
            >
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <div
                className="ml-4 flex-1 max-w-64 h-6 rounded-md text-xs flex items-center px-2"
                style={{ background: "var(--bg-base)", color: "var(--text-muted)" }}
              >
                app.studyai.io/dashboard
              </div>
            </div>

            {/* Dashboard content mockup */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Sidebar preview */}
              <div className="hidden md:block space-y-2">
                {["Dashboard", "Schedule", "Tasks", "Notes", "Analytics"].map((item, i) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
                    style={{
                      background: i === 0 ? "rgba(99,102,241,0.12)" : "transparent",
                      color: i === 0 ? "#6366f1" : "var(--text-muted)",
                    }}
                  >
                    <div
                      className="w-3.5 h-3.5 rounded"
                      style={{ background: i === 0 ? "#6366f1" : "var(--bg-elevated)" }}
                    />
                    {item}
                  </div>
                ))}
              </div>

              {/* Main content preview */}
              <div className="md:col-span-2 space-y-4">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Today's Goal", value: "6h", color: "#6366f1" },
                    { label: "Completed",    value: "4.2h", color: "#10b981" },
                    { label: "Streak",       value: "12d", color: "#f59e0b" },
                  ].map(({ label, value, color }) => (
                    <div
                      key={label}
                      className="p-3 rounded-xl"
                      style={{ background: "var(--bg-elevated)" }}
                    >
                      <p style={{ color: "var(--text-muted)", fontSize: "10px" }}>{label}</p>
                      <p className="font-display font-bold text-lg mt-0.5" style={{ color }}>
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Chart bar mockup */}
                <div
                  className="p-4 rounded-xl"
                  style={{ background: "var(--bg-elevated)" }}
                >
                  <p className="text-xs font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>
                    Weekly Study Hours
                  </p>
                  <div className="flex items-end gap-2 h-16">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md transition-all"
                        style={{
                          height: `${h}%`,
                          background:
                            i === 5
                              ? "linear-gradient(180deg, #6366f1, #8b5cf6)"
                              : "var(--bg-base)",
                          opacity: i === 5 ? 1 : 0.6,
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                      <span key={i} className="flex-1 text-center" style={{ fontSize: "9px", color: "var(--text-muted)" }}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Task list mockup */}
                <div className="space-y-2">
                  {["Mathematics Chapter 5", "Physics Lab Report", "English Essay Draft"].map((task, i) => (
                    <div
                      key={task}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: "var(--bg-elevated)" }}
                    >
                      <div
                        className="w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                        style={{
                          borderColor: i === 0 ? "#6366f1" : "var(--border)",
                          background: i === 0 ? "#6366f1" : "transparent",
                        }}
                      >
                        {i === 0 && (
                          <svg viewBox="0 0 10 10" className="w-2.5 h-2.5">
                            <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                          </svg>
                        )}
                      </div>
                      <span
                        className="text-xs flex-1"
                        style={{
                          color: i === 0 ? "var(--text-muted)" : "var(--text-primary)",
                          textDecoration: i === 0 ? "line-through" : "none",
                        }}
                      >
                        {task}
                      </span>
                      <span
                        className="text-2xs px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(99,102,241,0.1)", color: "#6366f1" }}
                      >
                        {["Done", "Today", "Tomorrow"][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating accent cards */}
          <FloatingCard
            delay={0.8}
            className="absolute -left-6 top-1/3 w-44 hidden lg:block"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <HiOutlineCheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              </div>
              <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                Task Done!
              </span>
            </div>
            <p className="text-2xs" style={{ color: "var(--text-muted)" }}>
              Physics lab report submitted
            </p>
          </FloatingCard>

          <FloatingCard
            delay={1.0}
            className="absolute -right-6 bottom-1/4 w-48 hidden lg:block"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-lg" style={{ background: "rgba(99,102,241,0.1)" }}>
                <HiOutlineSparkles className="w-3.5 h-3.5 m-1 text-brand-500" style={{ color: "#6366f1" }} />
              </div>
              <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                AI Tip
              </span>
            </div>
            <p className="text-2xs" style={{ color: "var(--text-muted)" }}>
              Review Math before your Friday exam for best results!
            </p>
          </FloatingCard>
        </motion.div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────── */}
      <section className="relative z-10 py-16 px-6 md:px-12 border-y" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <p
                className="font-display font-black text-4xl md:text-5xl gradient-text mb-1"
                style={{ display: "block" }}
              >
                {value}
              </p>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────── */}
      <section id="features" className="relative z-10 py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span
              className="badge badge-brand mb-4 inline-flex"
            >
              <HiOutlineBoltSlash className="w-3 h-3" />
              Packed with Features
            </span>
            <h2
              className="font-display font-bold text-4xl md:text-5xl mb-4 text-balance"
              style={{ color: "var(--text-primary)" }}
            >
              Everything you need to{" "}
              <span className="gradient-text">ace your studies</span>
            </h2>
            <p className="text-lg max-w-xl mx-auto text-balance" style={{ color: "var(--text-secondary)" }}>
              A complete toolkit designed for students who want to study smarter,
              stay organized, and achieve more.
            </p>
          </motion.div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────── */}
      <section
        id="how-it-works"
        className="relative z-10 py-24 px-6 md:px-12"
        style={{ background: "var(--bg-surface)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="font-display font-bold text-4xl md:text-5xl mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Up and running in{" "}
              <span className="gradient-text">3 simple steps</span>
            </h2>
            <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
              No complex setup. Start improving your studies in minutes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div
              className="absolute top-8 left-1/6 right-1/6 h-0.5 hidden md:block"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), rgba(139,92,246,0.3), transparent)",
              }}
            />

            {steps.map(({ step, title, description, icon: Icon }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="text-center relative"
              >
                {/* Step circle */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 relative"
                  style={{
                    background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))",
                    border: "1px solid rgba(99,102,241,0.2)",
                  }}
                >
                  <Icon className="w-7 h-7" style={{ color: "#6366f1" }} />
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-2xs font-bold
                                flex items-center justify-center text-white"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                  >
                    {i + 1}
                  </span>
                </div>
                <h3
                  className="font-display font-semibold text-lg mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────────── */}
      <section className="relative z-10 py-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center rounded-3xl overflow-hidden relative"
          style={{
            background: "linear-gradient(135deg, #4338ca 0%, #6366f1 40%, #8b5cf6 70%, #06b6d4 100%)",
            padding: "1px",
          }}
        >
          <div
            className="rounded-3xl px-8 md:px-16 py-16"
            style={{
              background: "linear-gradient(135deg, rgba(67,56,202,0.9) 0%, rgba(99,102,241,0.9) 40%, rgba(139,92,246,0.9) 70%, rgba(6,182,212,0.9) 100%)",
            }}
          >
            <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4 text-balance">
              Ready to Transform Your Study Life?
            </h2>
            <p className="text-lg text-white/80 mb-8 text-balance">
              Join thousands of students who already study smarter with AI Study Planner.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold
                           bg-white transition-all duration-200 hover:-translate-y-0.5
                           hover:shadow-lg w-full sm:w-auto justify-center"
                style={{ color: "#4338ca" }}
              >
                <HiOutlineRocketLaunch className="w-5 h-5" />
                Get Started for Free
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold
                           border-2 border-white/30 text-white transition-all duration-200
                           hover:border-white/60 hover:-translate-y-0.5 w-full sm:w-auto justify-center"
              >
                Sign In
                <HiOutlineArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer
        className="relative z-10 border-t py-10 px-6 md:px-12"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <p className="text-sm text-center" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} AI Study Planner. Made with ❤️ for students everywhere.
          </p>
          <div className="flex items-center gap-6 text-sm" style={{ color: "var(--text-muted)" }}>
            <a href="#" className="hover:text-brand-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-brand-500 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
