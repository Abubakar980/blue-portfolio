import { createContext, useContext, useState } from "react";

// 1️⃣ Create context with default structure
const ThemeContext = createContext({
  theme: "dark-blue",
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark-blue"); // dark-blue or light

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark-blue" ? "light" : "dark-blue"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className={
          theme === "dark-blue"
            ? "bg-gradient-to-b from-[#020B20] to-[#071B3C] text-sky-100 min-h-screen transition-all duration-300"
            : "bg-white text-gray-900 min-h-screen transition-all duration-300"
        }
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

// 2️⃣ Custom hook to access context safely
export const useTheme = () => useContext(ThemeContext);
