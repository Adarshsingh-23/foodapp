import "./Header.css";

const Header = () => {
  return (
    <header>
      <div className="header-contents">
        <span className="header-eyebrow">Freshly made, delivered fast</span>
        <h2>Good food, right where you are.</h2>
        <p>
          Discover comforting classics and exciting local favourites, prepared
          fresh and delivered to your door.
        </p>
        <a href="#explore-menu">
          <button>View Menu</button>
        </a>
      </div>
    </header>
  );
};

export default Header;
