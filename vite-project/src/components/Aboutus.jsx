import React from "react";

const AboutUs = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-gray-900">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              About Us
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We are a team of passionate professionals dedicated to providing the
            best solutions for your business growth and success.
          </p>
        </div>

        {/* Content */}
        <div className="mt-16 grid gap-12 md:grid-cols-2 items-center">
          
          {/* Text Section */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800">
              Who We Are
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Our company was founded with the mission to help businesses thrive
              in the digital world. We specialize in design, development, and
              marketing to ensure your brand grows effectively online.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              With years of experience and a passion for innovation, we have
              helped dozens of clients turn their ideas into successful digital
              products and businesses.
            </p>
          </div>

          {/* Image Section */}
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Team working"
              className="rounded-lg shadow-lg object-cover h-56 w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Office collaboration"
              className="rounded-lg shadow-lg object-cover h-56 w-full mt-6"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
