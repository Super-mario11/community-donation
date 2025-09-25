import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">
            DonateCommunity
          </Link>
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-green-200">
              Home
            </Link>
            <Link to="/about" className="hover:text-green-200">
              About Us
            </Link>
            <Link to="/how-it-works" className="hover:text-green-200">
              How It Works
            </Link>
            <Link to="/browse" className="hover:text-green-200">
              Browse NGOs
            </Link>
            <Link to="/faq" className="hover:text-green-200">
              FAQ
            </Link>
            <Link to="/contact" className="hover:text-green-200">
              Contact
            </Link>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-700 px-4 pb-4 space-y-2">
          <Link to="/" className="block hover:text-green-200">
            Home
          </Link>
          <Link to="/about" className="block hover:text-green-200">
            About Us
          </Link>
          <Link to="/how-it-works" className="block hover:text-green-200">
            How It Works
          </Link>
          <Link to="/browse" className="block hover:text-green-200">
            Browse NGOs
          </Link>
          <Link to="/faq" className="block hover:text-green-200">
            FAQ
          </Link>
          <Link to="/contact" className="block hover:text-green-200">
            Contact
          </Link>
          // Example inside Navbar component
          {user?.role === "donor" && (
            <Link to="/donor/dashboard" className="hover:text-green-200">
              Dashboard
            </Link>
          )}
          {user?.role === "ngo" && (
            <Link to="/ngo/dashboard" className="hover:text-green-200">
              Dashboard
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
