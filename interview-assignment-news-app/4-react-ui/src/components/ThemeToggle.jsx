// src/components/ThemeToggle.jsx
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

const ThemeToggle = ({ darkMode, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`p-2 rounded-full ${
        darkMode
          ? 'text-yellow-300 hover:bg-gray-700'
          : 'text-gray-600 hover:bg-gray-200'
      }`}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? (
        <SunIcon className="h-6 w-6" />
      ) : (
        <MoonIcon className="h-6 w-6" />
      )}
    </button>
  );
};

export default ThemeToggle;