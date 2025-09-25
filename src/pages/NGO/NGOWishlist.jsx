import React from "react";

const wishlist = [
  { item: "Books", quantity: 50 },
  { item: "Blankets", quantity: 20 },
  { item: "Stationery", quantity: 100 },
];

export default function NGOWishlist() {
  return (
    <div className="px-8 py-16">
      <h2 className="text-2xl font-bold mb-6">NGO Wishlist</h2>
      <ul className="space-y-4">
        {wishlist.map((wish, idx) => (
          <li key={idx} className="flex justify-between bg-white p-4 rounded shadow hover:shadow-md transition">
            <span>{wish.item}</span>
            <span>Quantity: {wish.quantity}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
