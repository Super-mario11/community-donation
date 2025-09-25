import React from "react";

const steps = [
  { title: "Create an Account", description: "Sign up as a donor or NGO to get started." },
  { title: "List Donations", description: "Donors can add items to donate with details." },
  { title: "Connect with NGOs", description: "NGOs can browse available donations and request them." },
  { title: "Schedule Pickup", description: "Coordinate pickup with volunteers or NGOs." },
];

export default function HowItWorks() {
  return (
    <section className="px-8 py-16 bg-green-50">
      <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-gray-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
