import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-black text-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="text-2xl font-extrabold tracking-wide text-white">
            MyBrand
          </div>
          
          {/* Links */}
          <div className="hidden md:flex space-x-8">
            <a
              href="#home"
              className="relative hover:text-indigo-400 transition duration-300"
            >
              Home
            </a>
            <a
              href="#about"
              className="relative hover:text-indigo-400 transition duration-300"
            >
              About
            </a>
            <a
              href="#services"
              className="relative hover:text-indigo-400 transition duration-300"
            >
              Services
            </a>
            <a
              href="#contact"
              className="relative hover:text-indigo-400 transition duration-300"
            >
              Contact
            </a>
          </div>

          {/* Button */}
          <div className="ml-4">
            <a
              href="#contact"
              className="px-4 py-2 rounded-full bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
