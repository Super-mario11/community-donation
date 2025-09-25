import React from "react";
import ContactForm from "../components/ContactForm";

export default function ContactUs() {
  return (
    <section className="px-8 py-16 bg-white text-gray-800">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <p className="mb-6">
        Have questions or feedback? Reach out to us using the form below.
      </p>
      <ContactForm />
    </section>
  );
}
