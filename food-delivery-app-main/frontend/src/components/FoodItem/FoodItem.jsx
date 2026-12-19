import { useContext } from "react";
import "./FoodItem.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img src={image} alt={name} className="food-item-img" />
        {!cartItems[id] ? (
          <button
            type="button"
            className="add"
            onClick={() => addToCart(id)}
            aria-label={`Add ${name} to cart`}
          >
            <span aria-hidden="true">+</span>
          </button>
        ) : (
          <div className="food-item-counter">
            <button
              type="button"
              aria-label={`Remove one ${name}`}
              onClick={() => removeFromCart(id)}
            >
              <span aria-hidden="true">-</span>
            </button>
            <p>{cartItems[id]}</p>
            <button
              type="button"
              aria-label={`Add another ${name}`}
              onClick={() => addToCart(id)}
            >
              <span aria-hidden="true">+</span>
            </button>
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating_starts" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">₹{price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
