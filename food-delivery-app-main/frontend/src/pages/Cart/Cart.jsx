import { Fragment, useContext, useState } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";

export const deliveryFee = 99;

const Cart = () => {
  const {
    cartItems,
    food_list,
    removeFromCart,
    getTotalCartAmount,
    getTotalQuantity,
  } = useContext(StoreContext);
  const totalQuantity = getTotalQuantity();
  const navigate = useNavigate();
  const [showCheckoutPopup, setShowCheckoutPopup] = useState(false);

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title cart-heading">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {totalQuantity === 0 ? (
          <p className="NoItems">Your basket is empty. Pick something delicious.</p>
        ) : (
          food_list.map((item, index) => {
            if (cartItems[item._id] > 0) {
              return (
                <Fragment key={item._id}>
                  <div
                    className="cart-items-title cart-items-item"
                    key={item._id}
                  >
                    <img src={item.image} alt="food img" />
                    <p>{item.name}</p>
                    <p>₹{item.price}</p>
                    <p>{cartItems[item._id]}</p>
                    <p>₹{item.price * cartItems[item._id]}</p>
                    <p
                      className="Remove"
                      onClick={() => removeFromCart(item._id)}
                    >
                      <img
                        src={assets.remove_icon_cross}
                        alt="remove_icon_cross"
                      />
                    </p>
                  </div>
                  <hr key={`hr-${item._id}-${index}`} />
                </Fragment>
              );
            }
          })
        )}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery fee</p>
              <p>₹{getTotalCartAmount() === 0 ? 0 : deliveryFee}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>
                ₹
                {getTotalCartAmount() === 0
                  ? 0
                  : getTotalCartAmount() + deliveryFee}
              </b>
            </div>
          </div>
          <button
            disabled={getTotalCartAmount() === 0}
            onClick={() => setShowCheckoutPopup(true)}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have a promocode, Enter it here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder="Promo Code" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
      {showCheckoutPopup && (
        <div
          className="checkout-popup-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowCheckoutPopup(false);
            }
          }}
        >
          <div
            className="checkout-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-popup-title"
          >
            <button
              className="checkout-popup-close"
              type="button"
              aria-label="Close"
              onClick={() => setShowCheckoutPopup(false)}
            >
              &times;
            </button>
            <div className="checkout-popup-check" aria-hidden="true">
              &#10003;
            </div>
            <h2 id="checkout-popup-title">Your order is proceeding!</h2>
            <p>Continue to add your delivery information.</p>
            <button
              className="checkout-popup-continue"
              type="button"
              onClick={() => navigate("/order")}
            >
              Continue to checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
