import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore Our Menu</h1>
      <p className="explore-menu-text">
        From quick lunches to indulgent desserts, find something for every
        kind of craving.
      </p>
      <div className="explore-menu-list">
        <button
          type="button"
          className={`explore-menu-list-item explore-menu-all ${
            category === "All" ? "selected" : ""
          }`}
          onClick={() => setCategory("All")}
          aria-pressed={category === "All"}
        >
          <span>All</span>
          <p>All dishes</p>
        </button>
        {menu_list.map((item) => {
          return (
            <button
              key={item.menu_name}
              type="button"
              className={`explore-menu-list-item ${
                category === item.menu_name ? "selected" : ""
              }`}
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
              aria-pressed={category === item.menu_name}
            >
              <img
                src={item.menu_image}
                alt=""
              />
              <p>{item.menu_name}</p>
            </button>
          );
        })}
      </div>
      <hr />
    </div>
  );
};

export default ExploreMenu;
