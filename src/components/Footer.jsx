import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-green-600 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">DonateCommunity</h3>
          <p>Connecting donors with NGOs and communities in need.</p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li><Link to="/" className="hover:text-green-200">Home</Link></li>
            <li><Link to="/about" className="hover:text-green-200">About Us</Link></li>
            <li><Link to="/how-it-works" className="hover:text-green-200">How It Works</Link></li>
            <li><Link to="/browse" className="hover:text-green-200">Browse NGOs</Link></li>
            <li><Link to="/faq" className="hover:text-green-200">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Contact</h3>
          <p>Email: support@donatecommunity.org</p>
          <p>Phone: +91 123 456 7890</p>
        </div>
      </div>
      <div className="mt-8 text-center text-gray-200 text-sm">
        &copy; 2025 DonateCommunity. All rights reserved.
      </div>
    </footer>
  );
}
