import { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category, searchTerm, setSearchTerm }) => {
  const { food_list } = useContext(StoreContext);
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleFoods = food_list.filter((item) => {
    const matchesCategory = category === "All" || category === item.category;
    const searchableText =
      `${item.name} ${item.description} ${item.category}`.toLowerCase();
    return matchesCategory && searchableText.includes(normalizedSearch);
  });

  return (
    <div className="food-display" id="food-display">
      <div className="food-display-heading">
        <h2>{category === "All" ? "Popular near you" : category}</h2>
        <label className="food-search">
          <span className="food-search-icon" aria-hidden="true">
            &#9906;
          </span>
          <input
            id="food-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search dishes"
            aria-label="Search dishes"
          />
        </label>
      </div>
      <div className="food-display-list">
        {visibleFoods.length > 0 ? (
          visibleFoods.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))
        ) : (
          <p className="food-search-empty">
            No dishes found. Try another name or category.
          </p>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
