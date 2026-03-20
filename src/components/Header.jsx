import { useState, useEffect } from "react";

export default function Header() {
  // Initialize darkMode from localStorage directly
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });

  // Apply the theme whenever darkMode changes
  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <>
      {/* Theme Button */}
      <div className="sun" onClick={() => setDarkMode(!darkMode)}>
        <img
          src={darkMode ? "/src/assets/Moon.svg" : "/src/assets/Sun.svg"}
          alt="theme toggle"
        />
      </div>

      {/* Header */}
      <div id="header">
        <img src="/src/assets/img.png" alt="logo" />
        <h3>ESI-GM</h3>
        <p className="school">
          École Supérieure d'Informatique Sidi Bel Abbès 8 Mai 1945
        </p>
        <h1>Welcome Back</h1>
        <p className="sign">Sign in to your ESI-GM account</p>
      </div>
    </>
  );
}