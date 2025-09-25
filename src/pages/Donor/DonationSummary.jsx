import React from "react";

export default function DonationSummary() {
  return (
    <div className="px-8 py-16">
      <h2 className="text-2xl font-bold mb-6">Your Donations</h2>
      <ul className="space-y-4">
        <li className="p-4 border rounded">Books - Quantity: 10</li>
        <li className="p-4 border rounded">Clothes - Quantity: 5</li>
      </ul>
    </div>
  );
}
