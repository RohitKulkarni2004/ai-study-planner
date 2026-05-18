import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { HiOutlinePlay, HiOutlinePause, HiOutlineArrowPath, HiOutlineCog6Tooth } from "react-icons/hi2";

const MODES = { focus: { label: "Focus", color: "#6366f1", default: 25 }, short: { label: "Short Break", color: "#10b981", default: 5 }, long: { label: "Long Break", color: "#06b6d4", default: 15 } };

const Pomodoro = () => {
  const [mode, setMode] = useState("focus");
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [customMinutes, setCustomMinutes] = useState({ focus: 25, short: 5, long: 15 });
  const [showSettings, setShowSettings] = useState(false);
  const intervalRef = useRef(null);
  const { color, label } = MODES[mode];

  const totalSeconds = customMinutes[mode] * 60;
  const elapsed = totalSeconds - (minutes * 60 + seconds);
  const progress = totalSeconds > 0 ? (elapsed / totalSeconds) * 100 : 0;
  const circumference = 2 * Math.PI * 120;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s === 0) {
            setMinutes((m) => {
              if (m === 0) {
                setRunning(false);
                if (mode === "focus") setSessions((prev) => prev + 1);
                new Notification?.("Session Complete!", { body: `${label} session done!` });
                return customMinutes[mode];
              }
              return m - 1;
            });
            return 59;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, mode]);

  const switchMode = (m) => {
    setRunning(false);
    setMode(m);
    setMinutes(customMinutes[m]);
    setSeconds(0);
  };

  const reset = () => {
    setRunning(false);
    setMinutes(customMinutes[mode]);
    setSeconds(0);
  };

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="space-y-6 pb-8 flex flex-col items-center">
      <div className="w-full flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl" style={{ color: "var(--text-primary)" }}>Focus Timer</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>{sessions} sessions completed today</p>
        </div>
        <button onClick={() => setShowSettings((v) => !v)} className="btn-secondary"><HiOutlineCog6Tooth className="w-4 h-4" /> Settings</button>
      </div>

      {showSettings && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5 w-full max-w-sm">
          <h3 className="font-display font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Timer Settings (minutes)</h3>
          <div className="space-y-3">
            {Object.entries(MODES).map(([key, { label }]) => (
              <div key={key} className="flex items-center justify-between">
                <label className="text-sm" style={{ color: "var(--text-secondary)" }}>{label}</label>
                <input type="number" min={1} max={120} className="input w-20 text-center" value={customMinutes[key]}
                  onChange={(e) => { const v = Math.max(1, Math.min(120, Number(e.target.value))); setCustomMinutes((p) => ({ ...p, [key]: v })); if (key === mode) { setMinutes(v); setSeconds(0); } }} />
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="flex gap-2 p-1 rounded-xl" style={{ background: "var(--bg-elevated)" }}>
        {Object.entries(MODES).map(([key, { label }]) => (
          <button key={key} onClick={() => switchMode(key)}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            style={{ background: mode === key ? color : "transparent", color: mode === key ? "white" : "var(--text-secondary)" }}>
            {label}
          </button>
        ))}
      </div>

      <div className="relative w-72 h-72">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 260 260">
          <circle cx="130" cy="130" r="120" fill="none" stroke="var(--bg-elevated)" strokeWidth="12" />
          <circle cx="130" cy="130" r="120" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
            strokeDasharray={circumference} strokeDashoffset={circumference - (progress / 100) * circumference}
            style={{ transition: "stroke-dashoffset 1s linear" }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-black text-6xl" style={{ color: "var(--text-primary)" }}>
            {pad(minutes)}:{pad(seconds)}
          </span>
          <span className="text-sm font-medium mt-1" style={{ color }}>{label}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setRunning((v) => !v)}
          className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl shadow-glow"
          style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}>
          {running ? <HiOutlinePause className="w-7 h-7" /> : <HiOutlinePlay className="w-7 h-7" />}
        </motion.button>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={reset}
          className="w-12 h-12 rounded-full flex items-center justify-center btn-secondary">
          <HiOutlineArrowPath className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
        {[{ label: "Sessions", value: sessions }, { label: "Focus Time", value: `${sessions * customMinutes.focus}m` }, { label: "Mode", value: label }].map(({ label, value }) => (
          <div key={label} className="glass-card p-4 text-center">
            <p className="text-xl font-display font-bold" style={{ color }}>{value}</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pomodoro;
