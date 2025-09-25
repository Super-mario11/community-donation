import React from "react";

export default function NGODashboard() {
  return (
    <div className="px-8 py-16">
      <h2 className="text-3xl font-bold mb-6">NGO Dashboard</h2>
      <p className="mb-4">Welcome back! Here you can manage your requests and donations.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Total Requests</h3>
          <p className="text-gray-600 text-2xl">12</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Pending Donations</h3>
          <p className="text-gray-600 text-2xl">5</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-lg mb-2">Completed Pickups</h3>
          <p className="text-gray-600 text-2xl">20</p>
        </div>
      </div>
    </div>
  );
}
