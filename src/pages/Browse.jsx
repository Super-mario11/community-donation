// src/pages/Browse.jsx
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import NGOCard from "../components/NGOCard";
import { fetchNGOs } from "../store/donorSlice";

export default function Browse() {
  const dispatch = useDispatch();
  const ngos = useSelector((state) => state.donor.ngos);
  const status = useSelector((state) => state.donor.status);

  useEffect(() => {
    if (status === "idle") dispatch(fetchNGOs());
  }, [status, dispatch]);

  return (
    <div className="px-8 py-16">
      <h2 className="text-2xl font-bold mb-8">Browse NGOs</h2>
      {status === "loading" && <p>Loading NGOs...</p>}
      {status === "succeeded" && ngos.length === 0 && <p>No NGOs found.</p>}
      {status === "succeeded" && ngos.length > 0 && (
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
      )}
    </div>
  );
}
