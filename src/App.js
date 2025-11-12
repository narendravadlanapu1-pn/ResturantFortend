// src/App.js
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import RegistrationPage from "./components/Regsistationpage";
import LoginPage from "./components/Loginpage";
import Homepage from "./components/Homepage";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Menu from "./components/Menu"; 
import FoodItem from './components/FoodItem'
import CartPage from "./components/CartPage";
import DeliveryDashboard from "./components/DeliveryDashboard";

function AppLayout() {
  const location = useLocation();
  const hideNavbarPaths = ["/login", "/register"];

  const shouldHideNavbar = hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {/* ✅ Show Navbar only when not on login/register */}
      {!shouldHideNavbar && <Navbar />}

      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Public routes */}
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* ✅ Protected routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Homepage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/menu"
          element={
            <ProtectedRoute>
              <Menu />
            </ProtectedRoute>
          }
        />
        <Route path="/menu/:id" element={<FoodItem />} />
         
        <Route path="/cart/:id" element={<CartPage />} />
        <Route path="/dashboard" element={<DeliveryDashboard />} />
  
        {/* 404 fallback route */}
        <Route path="*" element={<h2 style={{ textAlign: "center", marginTop: "50px" }}>Page Not Found</h2>} />
      </Routes>
    </>
  );
}

// ✅ Main App wrapper
function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
