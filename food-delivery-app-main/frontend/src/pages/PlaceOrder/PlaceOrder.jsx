import { useContext, useState } from "react";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import "./PlaceOrder.css";
import { deliveryFee } from "../Cart/Cart";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const PlaceOrder = () => {
  const { cartItems, getTotalCartAmount, setCartItems } =
    useContext(StoreContext);
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const updateCustomer = (field) => (event) => {
    setCustomer((current) => ({ ...current, [field]: event.target.value }));
  };

  const confirmOrder = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const items = Object.entries(cartItems)
        .filter(([, quantity]) => quantity > 0)
        .map(([foodId, quantity]) => ({ foodId, quantity }));
      const { data } = await axios.post(`${API_URL}/api/order/place`, {
        customer,
        items,
      });
      sessionStorage.setItem("fd_last_order_id", data.data.orderId);
      setCartItems({});
      navigate("/track-order", { state: { orderId: data.data.orderId } });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to place your order. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button className="GoBack" type="button" onClick={() => navigate("/cart")}>
        ⬅️Go Back to Cart Page
      </button>

      <form className="place-order" onSubmit={confirmOrder}>
        <div className="place-order-left">
          <h2 className="title">Delivery Information</h2>
          <div className="multi-fields">
            <input type="text" placeholder="First Name" autoComplete="given-name" value={customer.firstName} onChange={updateCustomer("firstName")} required />
            <input type="text" placeholder="Last Name" autoComplete="family-name" value={customer.lastName} onChange={updateCustomer("lastName")} required />
          </div>
          <input type="email" placeholder="Email Address" autoComplete="email" value={customer.email} onChange={updateCustomer("email")} required />
          <input type="text" placeholder="Street" autoComplete="street-address" value={customer.street} onChange={updateCustomer("street")} required />
          <div className="multi-fields">
            <input type="text" placeholder="City" autoComplete="address-level2" value={customer.city} onChange={updateCustomer("city")} required />
            <input type="text" placeholder="State" autoComplete="address-level1" value={customer.state} onChange={updateCustomer("state")} required />
          </div>
          <div className="multi-fields">
            <input type="text" placeholder="Zip Code" autoComplete="postal-code" value={customer.zipCode} onChange={updateCustomer("zipCode")} required />
            <input type="text" placeholder="Country" autoComplete="country-name" value={customer.country} onChange={updateCustomer("country")} required />
          </div>
          <input type="tel" placeholder="Phone" autoComplete="tel" value={customer.phone} onChange={updateCustomer("phone")} required />
          {error && <p className="place-order-error" role="alert">{error}</p>}
        </div>

        <div className="place-order-right">
          <div className="cart-total">
            <h2 className="title">Cart Total</h2>
            <div>
              <div className="cart-total-details">
                <p>Subtotal</p>
                <p>₹{getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Delivery Free</p>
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
              type="submit"
              disabled={getTotalCartAmount() === 0 || submitting}
            >
              {submitting ? "PLACING ORDER…" : "PLACE ORDER"}
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default PlaceOrder;
