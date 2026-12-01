import { useState } from "react";
import Signup from "./Signup.jsx";

export default function Header(){

  const [openModal, setOpenModal] = useState(false);

  const openmodal = () => {
    setOpenModal(true);
  };

  const closemodal = () => {
    setOpenModal(false);
  };

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Brand / Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="text-2xl font-bold text-indigo-600">
                My App
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 font-medium">
                Home
              </a>
              <a href="#about" className="text-gray-700 font-medium">
                About
              </a>
              <a href="#services" className="text-gray-700 font-medium">
                Services
              </a>
              <a href="#contact" className="text-gray-700 font-medium">
                Contact
              </a>
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:flex">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700" onClick={openmodal}>
                Sign In
              </button>
            </div>

          </div>
        </div>
      </header>
      {/* Signup Popup */}
      {openModal && (
        <Signup closemodal={closemodal} />
      )}
    </>
    )
}
