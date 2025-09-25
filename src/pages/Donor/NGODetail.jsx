import React from "react";

export default function NGODetail() {
  return (
    <div className="px-8 py-16">
      <h2 className="text-2xl font-bold mb-4">NGO Detail</h2>
      <p className="mb-2">Name: Helping Hands</p>
      <p className="mb-2">Description: Supports underprivileged children.</p>
      <p className="mb-2">Contact: contact@helpinghands.org</p>
      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
        Request Donation
      </button>
    </div>
  );
}
