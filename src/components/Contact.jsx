import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);

    // later you can integrate email service here
    alert("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
   <section
  id="contact"
  className="bg-gray-50 dark:bg-gray-900 
  text-gray-900 dark:text-white 
  py-20 px-6 md:px-16 lg:px-24 scroll-mt-20"
>
  <div className="max-w-4xl mx-auto">

    {/* Title */}
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
      Contact Me
    </h2>

    <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
      If you'd like to discuss a project or opportunity, feel free to reach out.
    </p>

    {/* Form */}
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-slate-800 
      border border-gray-200 dark:border-slate-700
      p-8 rounded-xl space-y-6 shadow-sm"
    >
      {/* Name */}
      <div>
        <label className="block mb-2 text-sm font-medium">
          Name
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-lg 
          bg-gray-100 dark:bg-slate-700
          border border-gray-300 dark:border-slate-600
          focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block mb-2 text-sm font-medium">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-lg 
          bg-gray-100 dark:bg-slate-700
          border border-gray-300 dark:border-slate-600
          focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Message */}
      <div>
        <label className="block mb-2 text-sm font-medium">
          Message
        </label>
        <textarea
          rows="5"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-lg 
          bg-gray-100 dark:bg-slate-700
          border border-gray-300 dark:border-slate-600
          focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full py-3 bg-blue-600 text-white 
        rounded-lg hover:bg-blue-500 transition"
      >
        Send Message
      </button>
    </form>

  </div>
</section>
  );
};

export default Contact;