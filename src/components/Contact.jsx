import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="px-8 py-16 text-center">
      <h3 className="text-3xl font-semibold mb-4">Contact Me</h3>
      <p className="text-gray-300">Let's connect! Reach me at:</p>
      <a
        href="mailto:anish@example.com"
        className="text-blue-400 underline"
      >
        anish@example.com
      </a>
    </section>
  );
};

export default Contact;
