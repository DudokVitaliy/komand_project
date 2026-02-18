import React, { useState } from "react";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import ThemeToggle from "./components/ThemeToggle";

// Тимчасові сторінки login/register
import LoginPage from "./components/Login";
import RegisterPage from "./components/Register";

function App() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
  };

  return (
    <BrowserRouter>
      <div className={dark ? "app dark" : "app"}>

        {/* HEADER */}
        <Header />

        {/* ROUTES */}
        <Routes>

          {/* Головна сторінка */}
          <Route
            path="/"
            element={
              <div className="products">
                <ProductCard />
              </div>
            }
          />

          {/* Сторінка логіну */}
          <Route path="/login" element={<LoginPage />} />

          {/* Сторінка реєстрації */}
          <Route path="/register" element={<RegisterPage />} />

        </Routes>

        {/* КНОПКА ТЕМИ */}
        <ThemeToggle dark={dark} toggleTheme={toggleTheme} />

      </div>
    </BrowserRouter>
  );
}

export default App;
