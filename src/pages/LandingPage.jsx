import React from "react";
import HeroSection from "../components/HeroSection";
import NGOCard from "../components/NGOCard";
import FAQItem from "../components/FAQItem";
import { useSelector } from "react-redux";

export default function LandingPage() {
  const ngos = useSelector((state) => state.donor.ngos);

  return (
    <div className="space-y-16">
      <HeroSection />

      {/* Browse NGOs Section */}
      <section className="px-8">
        <h2 className="text-3xl font-bold mb-6">Partner NGOs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {ngos.map((ngo) => (
            <NGOCard
              key={ngo.id}
              name={ngo.name}
              description={ngo.description}
              imageUrl={ngo.imageUrl}
              className="transition-transform transform hover:scale-105 hover:shadow-lg"
            />
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-8 py-16 bg-gray-100 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <FAQItem question="How can I donate items?" answer="You can browse NGOs and fill out the donation form." />
          <FAQItem question="How do NGOs manage requests?" answer="NGOs receive donation requests and confirm pickups." />
          <FAQItem question="Is my information safe?" answer="Yes, we follow strict privacy protocols." />
        </div>
      </section>
    </div>
  );
}
