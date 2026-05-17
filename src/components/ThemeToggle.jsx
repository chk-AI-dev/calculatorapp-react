export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <div className="theme-toggle">
      <span>{isDark ? 'Dark mode' : 'Light mode'}</span>
      <button type="button" aria-label="Toggle dark mode" onClick={onToggle}>
        {isDark ? '☀️' : '🌙'}
      </button>
    </div>
  );
}
