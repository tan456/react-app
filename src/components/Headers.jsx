
import { useState } from "react";
import { Link } from "react-router-dom";
import Signup from "./Signup.jsx";

export default function Header() {

  const [openModal, setOpenModal] = useState(false);
  const [authMode, setAuthMode] = useState("signup");

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  });

  const [toast, setToast] = useState(null);

  // Open Signup
  const openSignup = () => {
    setAuthMode("signup");
    setOpenModal(true);
  };

  // Open Signin
  const openSignin = () => {
    setAuthMode("signin");
    setOpenModal(true);
  };

  // Close popup
  const closemodal = () => {
    setOpenModal(false);
  };

  // Show notification
  const showToast = (message, type) => {
    setToast({ message, type });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // After successful login or signup
  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    closemodal();
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    showToast("Logged out successfully!", "success");
  };

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between items-center h-16">

            {/* Brand / Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="text-2xl font-bold text-indigo-600">
                My App
              </Link>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">

              <Link to="/" className="text-gray-700 font-medium">
                Home
              </Link>

              <a href="#about" className="text-gray-700 font-medium">
                About
              </a>

              <Link to="/products" className="text-gray-700 font-medium">
                Our Products
              </Link>

              <a href="#contact" className="text-gray-700 font-medium">
                Contact
              </a>

            </nav>

            {/* Authentication Buttons */}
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
                    onClick={openSignin}
                    className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50"
                  >
                    Sign In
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

          </div>

        </div>

      </header>

      {/* Signup / Signin Popup */}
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
