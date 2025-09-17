import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col justify-center items-center h-[80vh] text-center">
      <h2 className="text-4xl font-bold mb-4">
        Hi, I'm <span className="text-blue-400">Anish</span>
      </h2>
      <p className="text-lg text-gray-300">
        MERN Stack Developer | Problem Solver | Tech Enthusiast
      </p>
      <button className="mt-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg">
        Download Resume
      </button>
    </section>
  );
};

export default Hero;
