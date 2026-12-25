import { useContext, useState } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

const Navbar = ({ setShowLogin }) => {
  const { getTotalQuantity, user, logoutUser } = useContext(StoreContext);
  const totalQuantity = getTotalQuantity();
  const [menu, setMenu] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="navbar">
      <Link to="/" className="navbar-logo-link" onClick={() => setMobileMenuOpen(false)}>
        <span className="navbar-brand-mark" aria-hidden="true">T</span>
        <span className="navbar-brand-name">Tomato</span>
      </Link>
      <button
        type="button"
        className={`navbar-menu-toggle ${mobileMenuOpen ? "open" : ""}`}
        aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={`navbar-menu ${mobileMenuOpen ? "open" : ""}`}>
        <Link
          to="/"
          onClick={() => {
            setMenu("home");
            setMobileMenuOpen(false);
          }}
          className={menu === "home" ? "active" : ""}
        >
          Home
        </Link>
        <a
          href="#explore-menu"
          onClick={() => {
            setMenu("menu");
            setMobileMenuOpen(false);
          }}
          className={menu === "menu" ? "active" : ""}
        >
          Menu
        </a>
        <a
          href="#app-download"
          onClick={() => {
            setMenu("mobile-app");
            setMobileMenuOpen(false);
          }}
          className={menu === "mobile-app" ? "active" : ""}
        >
          Mobile App
        </a>
        <a
          href="#footer"
          onClick={() => {
            setMenu("contact-us");
            setMobileMenuOpen(false);
          }}
          className={menu === "contact-us" ? "active" : ""}
        >
          Contact Us
        </a>
      </ul>
      <div className="navbar-right">
        <button
          type="button"
          className="navbar-search"
          aria-label="Search dishes"
          onClick={() =>
            {
              document
                .getElementById("food-display")
                ?.scrollIntoView({ behavior: "smooth" });
              window.setTimeout(
                () => document.getElementById("food-search")?.focus(),
                300
              );
            }
          }
        >
          <img src={assets.search_icon} alt="" />
        </button>
        <div className="navbar-basket-icon">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="basket_icon" />
          </Link>
          <div className={totalQuantity === 0 ? "dotHidden" : "dot"}>
            <p>{totalQuantity}</p>
          </div>
        </div>

        {user ? (
          <div className="navbar-user">
            <span className="navbar-username">👋 {user.name}</span>
            <button className="navbar-logout-btn" onClick={logoutUser}>
              Logout
            </button>
          </div>
        ) : (
          <button onClick={() => setShowLogin(true)}>Sign in</button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
