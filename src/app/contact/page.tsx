import React from "react";

const Contact = () => {
  return (
    <div className="max-w-md mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-4 text-blue-600">Contact Us</h2>
      <p className="text-gray-700 mb-6">
        Feel free to contact us by filling the form below.
      </p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 p-2 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 p-2 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-gray-300 p-2 rounded"
          rows={4}
        ></textarea>
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default Contact;
