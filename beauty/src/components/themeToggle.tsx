import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const ThemeToggle = ({ darkMode, toggleTheme }: ThemeToggleProps) => (
  <button
    type="button"
    onClick={toggleTheme}
    aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    className="grid size-11 place-items-center rounded transition-colors hover:bg-subtle"
  >
    {darkMode ? <Sun size={20} strokeWidth={1.5} aria-hidden /> : <Moon size={20} strokeWidth={1.5} aria-hidden />}
  </button>
);

export default ThemeToggle;
