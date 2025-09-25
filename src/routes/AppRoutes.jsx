// src/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Public Pages
import LandingPage from "../pages/LandingPage";
import AboutUs from "../pages/AboutUs";
import HowItWorks from "../pages/HowItWorks";
import Browse from "../pages/Browse";
import FAQ from "../pages/FAQ";
import ContactUs from "../pages/ContactUs";

// Auth Pages
import DonorLogin from "../pages/Auth/DonorLogin";
import DonorRegister from "../pages/Auth/DonorRegister";
import NGOLogin from "../pages/Auth/NGOLogin";
import NGORegister from "../pages/Auth/NGORegister";

// Donor Pages
import DonorDashboard from "../pages/Donor/DonorDashboard";
import PartnerNGOs from "../pages/Donor/PartnerNGOs";
import NGODetail from "../pages/Donor/NGODetail";
import DonationSummary from "../pages/Donor/DonationSummary";

// NGO Pages
import NGODashboard from "../pages/NGO/NGODashboard";
import NGORequests from "../pages/NGO/NGORequests";
import Profile from "../pages/NGO/Profile";
import NGOWishlist from "../pages/NGO/NGOWishlist";

// Admin Pages
import AdminDashboard from "../admin/AdminDashboard";
import ManageNGOs from "../admin/ManageNGOs";
import ManageDonations from "../admin/ManageDonations";
import ManageUsers from "../admin/ManageUsers";
import Reports from "../admin/Reports";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/browse" element={<Browse />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/contact" element={<ContactUs />} />

      {/* Auth Pages */}
      <Route path="/login/donor" element={<DonorLogin />} />
      <Route path="/register/donor" element={<DonorRegister />} />
      <Route path="/login/ngo" element={<NGOLogin />} />
      <Route path="/register/ngo" element={<NGORegister />} />

      {/* Donor Pages */}
      <Route path="/donor/dashboard" element={<DonorDashboard />} />
      <Route path="/donor/partners" element={<PartnerNGOs />} />
      <Route path="/donor/ngodetail" element={<NGODetail />} />
      <Route path="/donor/donations" element={<DonationSummary />} />

      {/* NGO Pages */}
      <Route path="/ngo/dashboard" element={<NGODashboard />} />
      <Route path="/ngo/requests" element={<NGORequests />} />
      <Route path="/ngo/profile" element={<Profile />} />
      <Route path="/ngo/wishlist" element={<NGOWishlist />} />

      {/* Admin Pages */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/manage-ngos" element={<ManageNGOs />} />
      <Route path="/admin/manage-donations" element={<ManageDonations />} />
      <Route path="/admin/manage-users" element={<ManageUsers />} />
      <Route path="/admin/reports" element={<Reports />} />
    </Routes>
  );
}
