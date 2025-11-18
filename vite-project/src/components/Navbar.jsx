import React from "react";
import { assets } from "../data";
const Navbar = () => {
  return (
    <div className="absolute top-0 left-0 w-full z-10">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <img src={assets.logo} alt="logo" />
        <ul className="hidden md:flex gap-7 text-white">
            <a href="#" className="cursor-pointer hover:text-gray-300">Home</a>
            <a href="#" className="cursor-pointer hover:text-gray-300">About</a>
            <a href="#" className="cursor-pointer hover:text-gray-300">Projects</a>
            <a href="#" className="cursor-pointer hover:text-gray-300">Testimonials</a>
            <a href="#" className="cursor-pointer hover:text-gray-300">Contact</a>
        </ul>
        <button className="hidden md:block bg-white rounded-full px-8 py-2">Sign Up</button>
      </div>
    </div>
  );
};

export default Navbar;
