import React from "react";
import "../styles/toggle.css";

function ThemeToggle({ dark, toggleTheme }) {
  return (
    <button className="toggle" onClick={toggleTheme}>
      {dark ? "Світла тема" : "Темна тема"}
    </button>
  );
}

export default ThemeToggle;