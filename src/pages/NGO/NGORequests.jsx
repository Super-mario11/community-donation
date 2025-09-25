// src/pages/NGO/NGORequests.jsx
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchNGORequests } from "../../store/ngoSlice";

export default function NGORequests() {
  const dispatch = useDispatch();
  const requests = useSelector((state) => state.ngo.requests);
  const status = useSelector((state) => state.ngo.status);

  useEffect(() => {
    if (status === "idle") dispatch(fetchNGORequests());
  }, [status, dispatch]);

  return (
    <div className="px-8 py-16">
      <h2 className="text-2xl font-bold mb-6">Donation Requests</h2>
      {status === "loading" && <p>Loading requests...</p>}
      {status === "succeeded" && (
        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className="flex justify-between items-center bg-white p-4 rounded shadow hover:shadow-lg transition-transform transform hover:-translate-y-1"
            >
              <div>
                <p><strong>Donor:</strong> {req.donor}</p>
                <p><strong>Item:</strong> {req.item}</p>
                <p><strong>Quantity:</strong> {req.quantity}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  req.status === "Pending"
                    ? "bg-yellow-200 text-yellow-800"
                    : "bg-green-200 text-green-800"
                }`}
              >
                {req.status}
              </span>
            </div>
          ))}
        </div>
      )}
      {status === "failed" && <p className="text-red-500">Failed to load requests</p>}
    </div>
  );
}
