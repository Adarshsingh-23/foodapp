import "./Header.css";

const Header = () => {
  return (
    <header>
      <div className="header-scrim" aria-hidden="true" />
      <div className="header-contents">
        <span className="header-eyebrow">Dinner is sorted</span>
        <h1>Comforting food, delivered with care.</h1>
        <p>
          Explore neighbourhood favourites and everyday classics, prepared fresh
          and at your door in about 30 minutes.
        </p>
        <div className="header-actions">
          <a className="header-primary-action" href="#explore-menu">
            View Menu
          </a>
          <a className="header-secondary-action" href="/track-order">
            Track Order
          </a>
        </div>
      </div>
      <div className="header-details" aria-label="Delivery information">
        <div>
          <strong>30 min</strong>
          <span>Average delivery</span>
        </div>
        <div>
          <strong>4.9 ★</strong>
          <span>Customer rating</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
