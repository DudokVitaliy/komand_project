import React from "react";
import "../styles/header.css";
import { Link } from "react-router-dom"; // ✅ імпорт Link

function Header() {
  return (
    <>
      {/* ХЕДЕР */}
      <header className="header">

        <div className="left">

          {/* БЛОК ЛОГО */}
          <div className="logo-wrapper">

            <div className="logo">LX</div>

            {/* ВИПУКЛІСТЬ ПІД ЛОГО */}
            <div className="logo-bottom"></div>

          </div>

          <div className="logo-text">
            з рук в руки <br />
            від продавця до продавця
          </div>

        </div>

        {/* ПРАВА ЧАСТИНА (АВТОРИЗАЦІЯ) */}
        <div className="right">
          <Link to="/login" className="login-btn">
            Вхід
          </Link>
          <Link to="/register" className="register-btn">
            Реєстрація
          </Link>
        </div>

      </header>

      {/* ПОШУК ПІД ХЕДЕРОМ */}
      <div className="search-container">
        <input type="text" placeholder="ПОШУК" />
      </div>
    </>
  );
}

export default Header;
