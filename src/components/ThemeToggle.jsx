import "./ThemeToggle.css";

export default function ThemeToggle({ isLight, onToggle }) {
  const label = isLight
    ? "Switch to dark mode"
    : "Switch to light mode";

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={label}
      aria-pressed={isLight}
      title={label}
      onClick={onToggle}
    >
      <span className="toggle-knob" aria-hidden="true">
        <svg
          className="icon-sun"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <svg
          className="icon-moon"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>
    </button>
  );
}
