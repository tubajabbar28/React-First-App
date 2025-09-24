import React from "react";

const CardSection = () => {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mt-3 rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of solutions to help your business grow and succeed.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-2xl transform hover:-translate-y-2 transition duration-300 border border-gray-100 hover:border-indigo-500">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692"
                alt="Analytics"
                className="w-full h-48 object-cover group-hover:opacity-90 transition"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
            </div>
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800">Analytics</h3>
              <p className="mt-3 text-gray-600 text-sm">
                Get detailed insights into your data and make smarter decisions for your business.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-2xl transform hover:-translate-y-2 transition duration-300 border border-gray-100 hover:border-indigo-500">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="Design"
                className="w-full h-48 object-cover group-hover:opacity-90 transition"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
            </div>
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800">Design</h3>
              <p className="mt-3 text-gray-600 text-sm">
                Creative and modern designs that make your brand stand out in the market.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-2xl transform hover:-translate-y-2 transition duration-300 border border-gray-100 hover:border-indigo-500">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                alt="Marketing"
                className="w-full h-48 object-cover group-hover:opacity-90 transition"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
            </div>
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800">Marketing</h3>
              <p className="mt-3 text-gray-600 text-sm">
                Reach your target audience with smart and effective marketing strategies.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CardSection;
