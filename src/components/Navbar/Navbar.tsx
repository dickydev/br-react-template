import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold">My Landing Page</div>
      <div className="space-x-4">
        <a href="#features" className="hover:underline">
          Features
        </a>
        <a href="#testimonials" className="hover:underline">
          Testimonials
        </a>
        <a href="#contact" className="hover:underline">
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
