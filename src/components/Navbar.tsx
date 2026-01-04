import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-green-600 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="text-xl font-bold">
            SirAsif
          </div>

          {/* Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-green-200 transition">Home</a>
            <a href="#" className="hover:text-green-200 transition">About</a>
            <a href="#" className="hover:text-green-200 transition">Services</a>
            <a href="#" className="hover:text-green-200 transition">Contact</a>
          </div>

          {/* Button */}
          <div className="hidden md:block">
            <button className="bg-white text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-green-100 transition">
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;