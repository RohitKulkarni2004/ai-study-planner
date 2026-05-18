import { cn } from "../../utils/cn";

const Logo = ({ collapsed = false, size = "md", className = "" }) => {
  const sizes = {
    sm: { icon: "w-7 h-7", text: "text-base", gap: "gap-2" },
    md: { icon: "w-9 h-9", text: "text-lg",   gap: "gap-2.5" },
    lg: { icon: "w-11 h-11", text: "text-xl",  gap: "gap-3" },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className={cn("flex items-center", s.gap, className)}>
      {/* Icon */}
      <div
        className={cn(
          s.icon,
          "relative flex-shrink-0 rounded-xl flex items-center justify-center"
        )}
        style={{
          background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 60%, #06b6d4 100%)",
          boxShadow: "0 4px 16px rgba(99,102,241,0.4)",
        }}
      >
        {/* Brain icon SVG */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5 text-white"
          aria-hidden="true"
        >
          <path
            d="M9.5 2C7.57 2 6 3.57 6 5.5c0 .29.04.57.1.84C4.85 6.9 4 8.1 4 9.5c0 1.05.41 2 1.07 2.71C4.41 12.93 4 13.9 4 15c0 1.63.99 3.03 2.4 3.63C6.73 20.48 8.01 22 9.5 22h5c1.49 0 2.77-1.52 3.1-3.37C19.01 18.03 20 16.63 20 15c0-1.1-.41-2.07-1.07-2.79C19.59 11.5 20 10.55 20 9.5c0-1.4-.85-2.6-2.1-3.16.06-.27.1-.55.1-.84C18 3.57 16.43 2 14.5 2h-5z"
            fill="white"
            opacity="0.9"
          />
          <path
            d="M12 6v12M9 9h6M9 12h6M9 15h4"
            stroke="rgba(0,0,0,0.3)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Text */}
      {!collapsed && (
        <div className="leading-tight">
          <span
            className={cn("font-display font-bold block", s.text)}
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            StudyAI
          </span>
          <span className="text-2xs font-body tracking-widest uppercase opacity-40 text-current -mt-0.5 block"
            style={{ color: "var(--text-muted)", WebkitTextFillColor: "initial" }}
          >
            Study Smarter
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
