import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import "./TrackOrder.css";

const orderSteps = [
  { title: "Order placed", description: "We received your order." },
  { title: "Preparing", description: "The kitchen is getting started." },
  { title: "Out for delivery", description: "Your delivery is on its way to you." },
  { title: "Delivered", description: "Enjoy your meal!" },
];
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const TrackOrder = () => {
  const { state } = useLocation();
  const orderId =
    state?.orderId || sessionStorage.getItem("fd_last_order_id");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      return;
    }

    let active = true;
    const loadOrder = async () => {
      try {
        const { data } = await axios.get(
          `${API_URL}/api/order/${encodeURIComponent(orderId)}`
        );
        if (active) {
          setOrder(data.data);
          setError("");
        }
      } catch (requestError) {
        if (active) {
          setError(
            requestError.response?.data?.message ||
              "Unable to load order status. Please try again."
          );
        }
      }
    };

    loadOrder();
    const intervalId = window.setInterval(loadOrder, 15000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [orderId]);

  return (
    <main className="track-order">
      <Link className="track-order-back" to="/">
        ← Back to home
      </Link>
      <section className="track-order-card">
        <span className="track-order-label">ORDER TRACKING</span>
        <h1>{order?.status || (error ? "Order status unavailable" : "Order tracking")}</h1>
        {orderId ? (
          <p className="track-order-number">Order number: {orderId}</p>
        ) : (
          <p className="track-order-number">No recent order was found.</p>
        )}
        <ol className="track-order-steps">
          {orderSteps.map((step, index) => {
            const currentStep = orderStatuses.indexOf(order?.status);
            return (
            <li
              className={index <= currentStep ? "complete" : ""}
              key={step.title}
            >
              <span className="track-order-step-number">
                {index < currentStep ? "✓" : index + 1}
              </span>
              <div>
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </div>
            </li>
            );
          })}
        </ol>
        {order?.status === "Cancelled" && (
          <p className="track-order-note">This order has been cancelled.</p>
        )}
        {!order && !error && orderId && (
          <p className="track-order-note">Loading the latest order status…</p>
        )}
        {error && <p className="track-order-note track-order-error">{error}</p>}
      </section>
    </main>
  );
};

const orderStatuses = ["Order placed", "Preparing", "Out for delivery", "Delivered"];

export default TrackOrder;
