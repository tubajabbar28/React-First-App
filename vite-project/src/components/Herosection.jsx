import React from "react";

const Hero = () => {
  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800">
          Welcome to <span className="text-indigo-600">MyBrand</span>
        </h1>
        
        {/* Subtitle */}
        <p className="mt-4 text-lg text-gray-600">
          We provide the best services to help you grow your business online.
        </p>
        
        {/* Buttons */}
        <div className="mt-6 flex justify-center space-x-4">
          <a
            href="#"
            className="px-6 py-3 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700"
          >
            Get Started
          </a>
          <a
            href="#"
            className="px-6 py-3 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-100"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
