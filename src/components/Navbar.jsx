import { useTheme } from "../context/ThemeContext";
import { useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-opacity-70 shadow-sm px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold tracking-wide">
        <span className="text-sky-400">A</span>bubakar
      </h1>

      {/* Desktop menu */}
      <ul className="hidden md:flex gap-8 font-medium">
        {["Home", "About", "Services", "Skills", "Projects", "Contact"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="hover:text-sky-400 duration-200">
              {item}
            </a>
          </li>
        ))}
      </ul>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="ml-4 p-2 rounded-full hover:bg-sky-800/20 transition-all duration-200"
      >
        {theme === "dark-blue" ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* Mobile menu icon */}
      <button
        className="md:hidden p-2 ml-3 text-xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-opacity-90 backdrop-blur-md p-5 flex flex-col gap-4 md:hidden">
          {["Home", "About", "Services", "Skills", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="hover:text-sky-400 duration-200"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
