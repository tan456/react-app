
import { useState } from "react";
import { Link } from "react-router-dom";
import Signup from "./Signup.jsx";

export default function Header() {

  const [openModal, setOpenModal] = useState(false);
  const [authMode, setAuthMode] = useState("signup");
  const [menuOpen, setMenuOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  });

  const [toast, setToast] = useState(null);

  const openSignup = () => {
    setAuthMode("signup");
    setOpenModal(true);
  };

  const openLogin = () => {
    setAuthMode("Login");
    setOpenModal(true);
  };

  const closemodal = () => {
    setOpenModal(false);
  };

  const showToast = (message, type) => {
    setToast({ message, type });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    closemodal();
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setMenuOpen(false);
    showToast("Logged out successfully!", "success");
  };

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between items-center h-16">

            {/* Brand / Logo */}
            <div className="shrink-0">
              <Link to="/" className="text-2xl font-bold text-indigo-600">
                My App
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">

              <Link to="/" className="text-gray-700 font-medium">
                Home
              </Link>

              <Link to="/products" className="text-gray-700 font-medium">
                Our Products
              </Link>

              <Link to="/cart" className="text-gray-700 font-medium">
                Cart
              </Link>

              <Link to="/About" className="text-gray-700 font-medium">
                About Us
              </Link>

              <Link to="/Contact" className="text-gray-700 font-medium">
                Contact Us
              </Link>

            </nav>

            {/* Desktop Authentication */}
            <div className="hidden md:flex items-center gap-3">

              {currentUser ? (
                <>
                  <span className="text-gray-700 font-medium">
                    Hello, {currentUser.name}
                  </span>

                  <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={openLogin}
                    className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50"
                  >
                    Login
                  </button>

                  <button
                    onClick={openSignup}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                  >
                    Sign Up
                  </button>
                </>
              )}

            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700 text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <div className="md:hidden border-t py-4 flex flex-col gap-4">

              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>

              <Link to="/products" onClick={() => setMenuOpen(false)}>
                Our Products
              </Link>

              <Link to="/cart" onClick={() => setMenuOpen(false)}>
                Cart
              </Link>

              <Link to="/About" onClick={() => setMenuOpen(false)}>
                About Us
              </Link>

              <Link to="/Contact" onClick={() => setMenuOpen(false)}>
                Contact Us
              </Link>

              <hr />

              {currentUser ? (
                <>
                  <span className="text-gray-700 font-medium">
                    Hello, {currentUser.name}
                  </span>

                  <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-md w-fit"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-3">

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      openLogin();
                    }}
                    className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-md"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      openSignup();
                    }}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md"
                  >
                    Sign Up
                  </button>

                </div>
              )}

            </div>
          )}

        </div>

      </header>

      {/* Signup / Login Popup */}
      {openModal && (
        <Signup
          closemodal={closemodal}
          showToast={showToast}
          mode={authMode}
          setMode={setAuthMode}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-20 right-5 z-[200] px-5 py-3 rounded-lg shadow-lg text-white ${
            toast.type === "success"
              ? "bg-green-600"
              : "bg-red-600"
          }`}
        >
          <div className="flex items-center gap-3">

            <span>
              {toast.type === "success" ? "✓" : "!"}
            </span>

            <p>{toast.message}</p>

            <button onClick={() => setToast(null)}>
              &times;
            </button>

          </div>
        </div>
      )}

    </>
  );
}
