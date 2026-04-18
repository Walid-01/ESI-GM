import React, { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { Icon } from "./Icon";

export default function ThemeToggle() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const ThemeIcon = darkMode ? Icon.sun : Icon.moon;

  return (
    <button type="button" className="page-theme-btn" onClick={toggleTheme}>
      <ThemeIcon size={18} />
    </button>
  );
}