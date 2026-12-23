import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import TrackOrder from "./pages/TrackOrder/TrackOrder";
import Footer from "./components/Footer/Footer";
import LoginPopup from "./components/LoginPopup/LoginPopup";
import AdminDashboard from "./pages/Admin/AdminDashboard";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const { pathname } = useLocation();

  if (pathname.startsWith("/admin")) {
    return <AdminDashboard />;
  }

  return (
    <>
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className="app">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} /> 
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/track-order" element={<TrackOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
