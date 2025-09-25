import React from 'react';

export default function NGOCard({ name = 'NGO Name', description = 'Brief NGO description', imageUrl }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      {imageUrl && (
        <img src={imageUrl} alt={name} className="w-full h-40 object-cover" />
      )}
      <div className="p-4">
        <h3 className="text-lg font-bold mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <a href="/donor/ngodetail" className="text-green-600 font-semibold hover:underline">
          View Details
        </a>
      </div>
    </div>
  );
}

