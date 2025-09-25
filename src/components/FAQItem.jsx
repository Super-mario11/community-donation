import React, { useState } from 'react';


export default function FAQItem({ question, answer }) {
const [open, setOpen] = useState(false);
return (
<div className="border rounded-lg p-4 bg-white shadow hover:shadow-md transition">
<button
onClick={() => setOpen(!open)}
className="w-full text-left flex justify-between items-center font-semibold"
>
{question}
<span>{open ? '-' : '+'}</span>
</button>
{open && <p className="mt-2 text-gray-600">{answer}</p>}
</div>
);
}