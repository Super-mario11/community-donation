import React from "react";

export default function HeroSection() {
  return (
    <div className="bg-green-600 text-white py-32 px-8 text-center rounded-b-3xl relative overflow-hidden">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
        Community Donation & Pickup
      </h1>
      <p className="text-lg md:text-xl mb-8 animate-fadeIn delay-200">
        Connect with NGOs and make a difference in your community.
      </p>
      <a
        href="/browse"
        className="bg-white text-green-600 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition-transform transform hover:scale-105"
      >
        Browse NGOs
      </a>
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full animate-spin-slow"></div>
    </div>
  );
}
