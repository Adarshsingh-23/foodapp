import { createContext, useCallback, useEffect, useState } from "react";
import { food_list as defaultFoodList } from "../assets/assets";
import axios from "axios";

export const StoreContext = createContext(null);

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const StoreContextProvider = (props) => {
  const [food_list, setFoodList] = useState(defaultFoodList);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("fd_cart") || "{}");
      return savedCart && typeof savedCart === "object" ? savedCart : {};
    } catch {
      return {};
    }
  });
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null); // { name, email }
  const [authError, setAuthError] = useState("");

  // ─── Cart ───────────────────────────────────────────────────────────────────
  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const quantity = prev[itemId] || 0;
      if (quantity <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: quantity - 1 };
    });
  };

  const getTotalQuantity = () => {
    let totalQuantity = 0;
    for (const itemId in cartItems) {
      totalQuantity += cartItems[itemId];
    }
    return totalQuantity;
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const refreshFoodList = useCallback(async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/food/list`);
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        setFoodList(data.data);
      }
    } catch (error) {
      console.error("Unable to load food menu:", error);
    }
  }, []);

  // ─── Auth ────────────────────────────────────────────────────────────────────

  /**
   * Register a new user. Returns { success, message }.
   */
  const registerUser = async (name, email, password) => {
    setAuthError("");
    try {
      const { data } = await axios.post(`${API_URL}/api/user/register`, {
        name,
        email,
        password,
      });
      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem("fd_token", data.token);
        localStorage.setItem("fd_user", JSON.stringify(data.user));
        return { success: true };
      } else {
        setAuthError(data.message);
        return { success: false, message: data.message };
      }
    } catch (error) {
      const msg =
        error.response?.data?.message || "Registration failed. Try again.";
      setAuthError(msg);
      return { success: false, message: msg };
    }
  };

  /**
   * Login an existing user. Returns { success, message }.
   */
  const loginUser = async (email, password) => {
    setAuthError("");
    try {
      const { data } = await axios.post(`${API_URL}/api/user/login`, {
        email,
        password,
      });
      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem("fd_token", data.token);
        localStorage.setItem("fd_user", JSON.stringify(data.user));
        return { success: true };
      } else {
        setAuthError(data.message);
        return { success: false, message: data.message };
      }
    } catch (error) {
      const msg =
        error.response?.data?.message || "Login failed. Try again.";
      setAuthError(msg);
      return { success: false, message: msg };
    }
  };

  /**
   * Logout the current user.
   */
  const logoutUser = () => {
    setToken("");
    setUser(null);
    setCartItems({});
    localStorage.removeItem("fd_token");
    localStorage.removeItem("fd_user");
    localStorage.removeItem("fd_cart");
  };

  // Restore session from localStorage on first load
  useEffect(() => {
    refreshFoodList();

    const savedToken = localStorage.getItem("fd_token");
    const savedUser = localStorage.getItem("fd_user");
    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("fd_token");
        localStorage.removeItem("fd_user");
        setToken("");
        setUser(null);
      }
    }
  }, [refreshFoodList]);

  useEffect(() => {
    localStorage.setItem("fd_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // ─── Context Value ────────────────────────────────────────────────────────────
  const contextValue = {
    food_list,
    refreshFoodList,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalQuantity,
    // auth
    token,
    user,
    authError,
    setAuthError,
    registerUser,
    loginUser,
    logoutUser,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
