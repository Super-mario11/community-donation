import React, { useState } from "react";

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "Helping Hands",
    email: "contact@helpinghands.org",
    phone: "+91 987 654 3210",
    address: "123 Street, City, State",
  });

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Profile updated:", profile);
    // integrate with ngoService API
  };

  return (
    <div className="px-8 py-16 max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">NGO Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <input type="text" name="name" value={profile.name} onChange={handleChange} className="w-full p-3 border rounded" placeholder="NGO Name" required />
        <input type="email" name="email" value={profile.email} onChange={handleChange} className="w-full p-3 border rounded" placeholder="Email" required />
        <input type="text" name="phone" value={profile.phone} onChange={handleChange} className="w-full p-3 border rounded" placeholder="Phone" required />
        <input type="text" name="address" value={profile.address} onChange={handleChange} className="w-full p-3 border rounded" placeholder="Address" required />
        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition font-semibold">
          Update Profile
        </button>
      </form>
    </div>
  );
}
