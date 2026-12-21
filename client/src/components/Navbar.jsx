
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { BsRobot } from "react-icons/bs";

const Navbar = () => {
  return (
    <nav className="w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-green-600 p-2 rounded-xl text-white">
            <BsRobot size={25} />
          </div>
          <span className="text-2xl font-bold text-gray-900">
            Interview<span className="text-green-600">IQ</span>.AI
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a href="#home" className="hover:text-green-600">Home</a>
          <a href="#features" className="hover:text-green-600">Features</a>
          <a href="#how-it-works" className="hover:text-green-600">
            How It Works
          </a>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <Link
            to="/auth"
            className="text-gray-700 font-semibold hover:text-green-600"
          >
            Login
          </Link>

          <Link to="/auth">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-green-700"
            >
              Get Started
            </motion.button>
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;