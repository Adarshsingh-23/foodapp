import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { food_list as defaultFoodList } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import "./AdminDashboard.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
const orderStatuses = [
  "Order placed",
  "Preparing",
  "Out for delivery",
  "Delivered",
  "Cancelled",
];
const emptyFood = {
  name: "",
  description: "",
  price: "",
  category: "",
  image: "",
};

const AdminDashboard = () => {
  const { token, loginUser, logoutUser, refreshFoodList } =
    useContext(StoreContext);
  const [activeSection, setActiveSection] = useState("overview");
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [foodForm, setFoodForm] = useState(emptyFood);
  const [editingFoodId, setEditingFoodId] = useState("");
  const [showFoodForm, setShowFoodForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const authHeaders = useMemo(
    () => ({ headers: { Authorization: `Bearer ${token}` } }),
    [token]
  );

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      let foodResponse = await axios.get(
        `${API_URL}/api/admin/foods`,
        authHeaders
      );
      let menuFoods = foodResponse.data.data;

      if (menuFoods.length === 0) {
        const importResponse = await axios.post(
          `${API_URL}/api/admin/foods/import`,
          { foods: defaultFoodList },
          authHeaders
        );
        menuFoods = importResponse.data.data;
      }

      const orderResponse = await axios.get(
        `${API_URL}/api/admin/orders`,
        authHeaders
      );
      setFoods(menuFoods);
      setOrders(orderResponse.data.data);
      await refreshFoodList();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to load the admin dashboard. Check the backend connection."
      );
    } finally {
      setLoading(false);
    }
  }, [authHeaders, refreshFoodList]);

  useEffect(() => {
    if (token) {
      loadDashboard();
    }
  }, [loadDashboard, token]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    const result = await loginUser(email, password);
    if (!result.success) {
      setError(result.message);
    } else {
      setPassword("");
    }
  };

  const startAddFood = () => {
    setEditingFoodId("");
    setFoodForm(emptyFood);
    setShowFoodForm(true);
    setError("");
  };

  const startEditFood = (food) => {
    setEditingFoodId(food._id);
    setFoodForm({
      name: food.name,
      description: food.description,
      price: food.price,
      category: food.category,
      image: food.image,
    });
    setShowFoodForm(true);
    setError("");
  };

  const saveFood = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const url = editingFoodId
        ? `${API_URL}/api/admin/foods/${encodeURIComponent(editingFoodId)}`
        : `${API_URL}/api/admin/foods`;
      const response = await axios({
        method: editingFoodId ? "put" : "post",
        url,
        data: { ...foodForm, price: Number(foodForm.price) },
        ...authHeaders,
      });
      if (editingFoodId) {
        setFoods((current) =>
          current.map((food) =>
            food._id === editingFoodId ? response.data.data : food
          )
        );
      } else {
        setFoods((current) => [...current, response.data.data]);
      }
      await refreshFoodList();
      setShowFoodForm(false);
      setFoodForm(emptyFood);
      setNotice(editingFoodId ? "Food item updated." : "Food item added.");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Unable to save this food item."
      );
    } finally {
      setSaving(false);
    }
  };

  const deleteFood = async (food) => {
    if (!window.confirm(`Remove "${food.name}" from the menu?`)) {
      return;
    }
    setError("");
    setNotice("");
    try {
      await axios.delete(
        `${API_URL}/api/admin/foods/${encodeURIComponent(food._id)}`,
        authHeaders
      );
      setFoods((current) => current.filter((item) => item._id !== food._id));
      await refreshFoodList();
      setNotice("Food item removed.");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Unable to remove this item."
      );
    }
  };

  const changeOrderStatus = async (orderId, status) => {
    setError("");
    try {
      const response = await axios.patch(
        `${API_URL}/api/admin/orders/${orderId}/status`,
        { status },
        authHeaders
      );
      setOrders((current) =>
        current.map((order) =>
          order._id === orderId ? response.data.data : order
        )
      );
      setNotice("Order status updated.");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to update the order status."
      );
    }
  };

  const handleLogout = () => {
    logoutUser();
    setFoods([]);
    setOrders([]);
    setNotice("");
    setError("");
  };

  if (!token) {
    return (
      <main className="admin-login-page">
        <Link className="admin-back-link" to="/">
          ← Back to the store
        </Link>
        <form className="admin-login-card" onSubmit={handleLogin}>
          <span className="admin-eyebrow">FOOD DELIVERY · ADMIN</span>
          <h1>Welcome back</h1>
          <p>Sign in with the administrator account to manage your store.</p>
          {error && <p className="admin-alert error">{error}</p>}
          <label>
            Email address
            <input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button type="submit" className="admin-primary-button">
            Sign in to dashboard
          </button>
          <small>
            Admin access is limited to the account assigned the configured
            administrator email and role.
          </small>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand">
          <span className="admin-brand-mark">F</span>
          <span>
            <strong>FreshBite</strong>
            <small>ADMIN CONSOLE</small>
          </span>
        </Link>
        <p className="admin-nav-label">WORKSPACE</p>
        <nav className="admin-nav" aria-label="Admin navigation">
          <button
            className={activeSection === "overview" ? "active" : ""}
            onClick={() => setActiveSection("overview")}
          >
            <span aria-hidden="true">⌂</span> Overview
          </button>
          <button
            className={activeSection === "foods" ? "active" : ""}
            onClick={() => setActiveSection("foods")}
          >
            <span aria-hidden="true">▦</span> Food menu
            <span className="admin-nav-count">{foods.length}</span>
          </button>
          <button
            className={activeSection === "orders" ? "active" : ""}
            onClick={() => setActiveSection("orders")}
          >
            <span aria-hidden="true">▤</span> Orders
            <span className="admin-nav-count">{orders.length}</span>
          </button>
        </nav>
        <div className="admin-sidebar-bottom">
          <Link to="/">← View storefront</Link>
          <button onClick={handleLogout}>Sign out</button>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-eyebrow">MANAGEMENT</span>
            <h1>
              {activeSection === "foods"
                ? "Food menu"
                : activeSection === "orders"
                  ? "Orders"
                  : "Overview"}
            </h1>
          </div>
          <span className="admin-status"><i /> Store dashboard</span>
        </header>

        {error && (
          <div className="admin-alert error" role="alert">
            {error}
          </div>
        )}
        {notice && (
          <div className="admin-alert success" role="status">
            {notice}
          </div>
        )}

        {loading ? (
          <div className="admin-loading">Loading your store data…</div>
        ) : (
          <>
            {activeSection === "overview" && (
              <section className="admin-overview">
                <div className="admin-welcome-panel">
                  <div>
                    <span className="admin-eyebrow">YOUR STORE AT A GLANCE</span>
                    <h2>Good food, better business.</h2>
                    <p>
                      Manage your menu and keep every order moving from one
                      place.
                    </p>
                  </div>
                  <span className="admin-welcome-art" aria-hidden="true">
                    ✦
                  </span>
                </div>
                <div className="admin-stat-grid">
                  <article className="admin-stat-card">
                    <span>MENU ITEMS</span>
                    <strong>{foods.length}</strong>
                    <small>Available in your catalog</small>
                  </article>
                  <article className="admin-stat-card">
                    <span>TOTAL ORDERS</span>
                    <strong>{orders.length}</strong>
                    <small>Orders received</small>
                  </article>
                  <article className="admin-stat-card">
                    <span>IN PROGRESS</span>
                    <strong>
                      {
                        orders.filter((order) =>
                          ["Order placed", "Preparing", "Out for delivery"].includes(
                            order.status
                          )
                        ).length
                      }
                    </strong>
                    <small>Need attention</small>
                  </article>
                  <article className="admin-stat-card">
                    <span>COMPLETED</span>
                    <strong>
                      {orders.filter((order) => order.status === "Delivered").length}
                    </strong>
                    <small>Successfully delivered</small>
                  </article>
                </div>
                <div className="admin-quick-actions">
                  <div>
                    <h2>Quick actions</h2>
                    <p>Jump straight into the tasks that keep your store running.</p>
                  </div>
                  <button
                    className="admin-primary-button"
                    onClick={() => {
                      startAddFood();
                      setActiveSection("foods");
                    }}
                  >
                    <span aria-hidden="true">+</span> Add food item
                  </button>
                  <button
                    className="admin-secondary-button"
                    onClick={() => setActiveSection("orders")}
                  >
                    Review orders <span aria-hidden="true">→</span>
                  </button>
                </div>
                <section className="admin-recent-orders">
                  <div className="admin-section-heading">
                    <div>
                      <h2>Recent orders</h2>
                      <p>The latest orders from your customers.</p>
                    </div>
                    <button onClick={() => setActiveSection("orders")}>
                      View all →
                    </button>
                  </div>
                  {orders.length === 0 ? (
                    <p className="admin-empty">New orders will appear here.</p>
                  ) : (
                    <div className="admin-table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ORDER</th>
                            <th>CUSTOMER</th>
                            <th>DATE</th>
                            <th>TOTAL</th>
                            <th>STATUS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.slice(0, 5).map((order) => (
                            <tr key={order._id}>
                              <td className="admin-order-code">{order.orderId}</td>
                              <td>{order.customer.firstName} {order.customer.lastName}</td>
                              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                              <td>₹{order.total}</td>
                              <td><span className={`admin-order-badge ${order.status.toLowerCase().replaceAll(" ", "-")}`}>{order.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </section>
            )}

            {activeSection === "foods" && (
              <section className="admin-foods-section">
                <div className="admin-section-heading">
                  <div>
                    <h2>Menu catalog</h2>
                    <p>Add, update, and remove dishes from your storefront.</p>
                  </div>
                  <button
                    className="admin-primary-button"
                    onClick={startAddFood}
                  >
                    + Add food item
                  </button>
                </div>
                {showFoodForm && (
                  <form className="admin-food-form" onSubmit={saveFood}>
                    <div className="admin-form-heading">
                      <h3>{editingFoodId ? "Edit food item" : "New food item"}</h3>
                      <button
                        type="button"
                        aria-label="Close form"
                        onClick={() => setShowFoodForm(false)}
                      >
                        ×
                      </button>
                    </div>
                    <div className="admin-form-grid">
                      <label>
                        Dish name
                        <input
                          value={foodForm.name}
                          onChange={(event) =>
                            setFoodForm({ ...foodForm, name: event.target.value })
                          }
                          required
                        />
                      </label>
                      <label>
                        Category
                        <input
                          value={foodForm.category}
                          onChange={(event) =>
                            setFoodForm({ ...foodForm, category: event.target.value })
                          }
                          required
                        />
                      </label>
                      <label>
                        Price (₹)
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={foodForm.price}
                          onChange={(event) =>
                            setFoodForm({ ...foodForm, price: event.target.value })
                          }
                          required
                        />
                      </label>
                      <label>
                        Image URL
                        <input
                          type="url"
                          value={foodForm.image}
                          onChange={(event) =>
                            setFoodForm({ ...foodForm, image: event.target.value })
                          }
                          required
                        />
                      </label>
                      <label className="admin-description-field">
                        Description
                        <textarea
                          rows="3"
                          value={foodForm.description}
                          onChange={(event) =>
                            setFoodForm({
                              ...foodForm,
                              description: event.target.value,
                            })
                          }
                          required
                        />
                      </label>
                    </div>
                    <div className="admin-form-actions">
                      <button
                        type="button"
                        className="admin-secondary-button"
                        onClick={() => setShowFoodForm(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="admin-primary-button"
                        disabled={saving}
                      >
                        {saving ? "Saving…" : editingFoodId ? "Save changes" : "Add to menu"}
                      </button>
                    </div>
                  </form>
                )}
                <div className="admin-food-grid">
                  {foods.map((food) => (
                    <article className="admin-food-card" key={food._id}>
                      <img src={food.image} alt={food.name} />
                      <div className="admin-food-card-body">
                        <div className="admin-food-title-row">
                          <h3>{food.name}</h3>
                          <strong>₹{food.price}</strong>
                        </div>
                        <span className="admin-food-category">{food.category}</span>
                        <p>{food.description}</p>
                        <div className="admin-food-actions">
                          <button onClick={() => startEditFood(food)}>Edit</button>
                          <button
                            className="delete"
                            onClick={() => deleteFood(food)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {activeSection === "orders" && (
              <section className="admin-orders-section">
                <div className="admin-section-heading">
                  <div>
                    <h2>Order management</h2>
                    <p>Track customer orders and update their delivery progress.</p>
                  </div>
                  <span className="admin-order-total">{orders.length} orders</span>
                </div>
                {orders.length === 0 ? (
                  <div className="admin-empty admin-empty-card">
                    <span aria-hidden="true">▤</span>
                    <h3>No orders yet</h3>
                    <p>Placed orders will show up here for your team to manage.</p>
                  </div>
                ) : (
                  <div className="admin-order-list">
                    {orders.map((order) => (
                      <article className="admin-order-card" key={order._id}>
                        <div className="admin-order-card-top">
                          <div>
                            <span className="admin-eyebrow">{order.orderId}</span>
                            <h3>{order.customer.firstName} {order.customer.lastName}</h3>
                            <p>{new Date(order.createdAt).toLocaleString()}</p>
                          </div>
                          <label className="admin-status-select">
                            Order status
                            <select
                              value={order.status}
                              onChange={(event) =>
                                changeOrderStatus(order._id, event.target.value)
                              }
                            >
                              {orderStatuses.map((status) => (
                                <option key={status} value={status}>{status}</option>
                              ))}
                            </select>
                          </label>
                        </div>
                        <div className="admin-order-card-details">
                          <div className="admin-order-items">
                            {order.items.map((item, index) => (
                              <div key={`${item.foodId}-${index}`}>
                                <img src={item.image} alt="" />
                                <span>{item.name} <small>× {item.quantity}</small></span>
                                <strong>₹{item.price * item.quantity}</strong>
                              </div>
                            ))}
                          </div>
                          <div className="admin-order-customer">
                            <strong>Delivery details</strong>
                            <p>{order.customer.email}</p>
                            <p>{order.customer.phone}</p>
                            <p>
                              {order.customer.street}, {order.customer.city},{" "}
                              {order.customer.state} {order.customer.zipCode},{" "}
                              {order.customer.country}
                            </p>
                            <div>
                              <span>Total</span>
                              <b>₹{order.total}</b>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </section>
    </main>
  );
};

export default AdminDashboard;
