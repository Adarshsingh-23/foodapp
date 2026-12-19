import "./Header.css";

const Header = () => {
  return (
    <header>
      <div className="header-contents">
        <span className="header-eyebrow">Dinner is sorted</span>
        <h2>Comforting food, delivered with care.</h2>
        <p>
          Explore neighbourhood favourites and everyday classics, prepared fresh
          and at your door in about 30 minutes.
        </p>
        <a href="#explore-menu">
          <button>View Menu</button>
        </a>
      </div>
    </header>
  );
};

export default Header;
