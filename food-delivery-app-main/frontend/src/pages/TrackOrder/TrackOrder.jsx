import { Link, useLocation } from "react-router-dom";
import "./TrackOrder.css";

const orderSteps = [
  { title: "Order confirmed", description: "We received your order.", complete: true },
  { title: "Preparing your food", description: "The kitchen is getting started.", complete: false },
  { title: "On the way", description: "Your delivery is on its way to you.", complete: false },
  { title: "Delivered", description: "Enjoy your meal!", complete: false },
];

const TrackOrder = () => {
  const { state } = useLocation();
  const orderId =
    state?.orderId || sessionStorage.getItem("fd_last_order_id");

  return (
    <main className="track-order">
      <Link className="track-order-back" to="/">
        ← Back to home
      </Link>
      <section className="track-order-card">
        <span className="track-order-label">ORDER TRACKING</span>
        <h1>Your order is confirmed</h1>
        {orderId ? (
          <p className="track-order-number">Order number: {orderId}</p>
        ) : (
          <p className="track-order-number">No recent order was found.</p>
        )}
        <ol className="track-order-steps">
          {orderSteps.map((step, index) => (
            <li
              className={step.complete ? "complete" : ""}
              key={step.title}
            >
              <span className="track-order-step-number">{index + 1}</span>
              <div>
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="track-order-note">
          Live delivery updates are not connected yet. This page currently
          shows a demo tracking status.
        </p>
      </section>
    </main>
  );
};

export default TrackOrder;
