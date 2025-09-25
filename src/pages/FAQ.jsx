import React from 'react';
import FAQItem from '../components/FAQItem';


const faqs = [
{ question: 'How can I donate items?', answer: 'You can create an account, then fill out the donation form with item details.' },
{ question: 'Who can receive donations?', answer: 'Registered NGOs and verified community members can request items.' },
{ question: 'Is there a pickup service?', answer: 'Yes, volunteers can schedule pickups from donors directly.' },
];


export default function FAQ() {
return (
<section className="px-8 py-16 bg-gray-50">
<h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
<div className="space-y-4">
{faqs.map((faq, idx) => (
<FAQItem key={idx} question={faq.question} answer={faq.answer} />
))}
</div>
</section>
);
}