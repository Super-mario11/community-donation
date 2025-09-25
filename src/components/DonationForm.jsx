// src/components/DonationForm.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addDonation } from "../store/donorSlice";

export default function DonationForm() {
  const dispatch = useDispatch();
  const [donation, setDonation] = useState({
    item: "",
    quantity: "",
    ngoId: "",
  });

  const handleChange = (e) => setDonation({ ...donation, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addDonation(donation)); // Redux action to add donation
    setDonation({ item: "", quantity: "", ngoId: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow-md max-w-lg mx-auto space-y-4 transition-transform transform hover:-translate-y-1"
    >
      <h3 className="text-xl font-semibold mb-4">Create a Donation</h3>
      <input
        type="text"
        name="item"
        value={donation.item}
        onChange={handleChange}
        placeholder="Item Name"
        className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
      <input
        type="number"
        name="quantity"
        value={donation.quantity}
        onChange={handleChange}
        placeholder="Quantity"
        className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
      <input
        type="text"
        name="ngoId"
        value={donation.ngoId}
        onChange={handleChange}
        placeholder="NGO ID"
        className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
      <button
        type="submit"
        className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition-transform transform hover:scale-105 font-semibold"
      >
        Submit Donation
      </button>
    </form>
  );
}
