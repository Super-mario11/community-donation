import React from "react";
import NGOCard from "../../components/NGOCard";

export default function PartnerNGOs() {
  return (
    <section className="px-8 py-16">
      <h2 className="text-2xl font-bold mb-8">Your Partner NGOs</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <NGOCard name="Helping Hands" description="Supports children in need" />
        <NGOCard name="Food For All" description="Provides meals for homeless" />
      </div>
    </section>
  );
}
