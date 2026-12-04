
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import InquiryForm from "./components/InquiryForm";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Packages from "./pages/Packages";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Favourites from "./pages/Favourites";

// Admin imports
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/pages/AdminDashboard";
import ManageDestinations from "./admin/pages/ManageDestinations";
import ManagePackages from "./admin/pages/ManagePackages";
import ManageCategories from "./admin/pages/ManageCategories";
import ManageUsers from "./admin/pages/ManageUsers";
import ManageOffers from "./admin/pages/ManageOffers";
import AdminSettings from "./admin/pages/AdminSettings";

import "./App.css";

// Contact Page
function Contact() {
  return (
    <section className="page-content">
      <h1>Contact Us</h1>
      <p>Have a travel question? Get in touch with us.</p>
    </section>
  );
}

// User Website Layout
function PublicLayout() {
  const [showInquiry, setShowInquiry] = useState(false);

  return (
    <>
      <Header
        onInquiryClick={() => setShowInquiry(true)}
      />

      <Outlet />

      {showInquiry && (
        <div className="inquiry-overlay">
          <div className="inquiry-modal">
            <button
              className="close-btn"
              onClick={() => setShowInquiry(false)}
            >
              ×
            </button>

            <InquiryForm
              onClose={() => setShowInquiry(false)}
            />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

// Protected Admin Route
function ProtectedRoute() {
  const isAdminLoggedIn =
    localStorage.getItem("isAdminLoggedIn") === "true";

  return isAdminLoggedIn
    ? <Outlet />
    : <Navigate to="/login" replace />;
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* User Website Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />

          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />

          <Route path="destinations" element={<Destinations />} />

          <Route
            path="destinations/:id"
            element={<DestinationDetails />}
          />

          <Route path="packages" element={<Packages />} />
          <Route path="favourites" element={<Favourites />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Protected Admin Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>

            <Route index element={<AdminDashboard />} />

            <Route
              path="destinations"
              element={<ManageDestinations />}
            />

            <Route
              path="packages"
              element={<ManagePackages />}
            />

            <Route
              path="categories"
              element={<ManageCategories />}
            />

            <Route
              path="users"
              element={<ManageUsers />}
            />

            <Route
              path="offers"
              element={<ManageOffers />}
            />

            <Route
              path="settings"
              element={<AdminSettings />}
            />

          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
