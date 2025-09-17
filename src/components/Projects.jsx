import React from "react";

const Projects = () => {
  return (
    <section id="projects" className="px-8 py-16 bg-gray-800">
      <h3 className="text-3xl font-semibold mb-6">Projects</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 bg-gray-700 rounded-lg shadow-md hover:scale-105 transition">
          <h4 className="text-xl font-bold">E-commerce Website</h4>
          <p className="text-gray-300">
            Built with MERN stack, JWT auth, and payment gateway integration.
          </p>
        </div>
        <div className="p-4 bg-gray-700 rounded-lg shadow-md hover:scale-105 transition">
          <h4 className="text-xl font-bold">To-Do App</h4>
          <p className="text-gray-300">
            Task management app with React, Node.js, and MongoDB.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
