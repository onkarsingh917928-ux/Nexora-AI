
import React, { memo } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
];

const Navbar = () => {
  return (
    <nav
      className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Nexora AI Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="Nexora AI home"
        >
          <img
            src="/nexora-logo.png"
            alt="Nexora AI Logo"
            width="48"
            height="48"
            loading="eager"
            decoding="async"
            className="h-12 w-12 rounded-xl object-cover shadow-lg shadow-emerald-200"
          />

          <div className="flex flex-col">
            <span className="text-2xl font-extrabold tracking-tight leading-none text-gray-900">
              Nexora <span className="text-emerald-500">AI</span>
            </span>

            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
              Career. Reimagined.
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-9 text-sm font-semibold text-gray-600 md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="transition-colors hover:text-emerald-500"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Authentication Buttons */}
        <div className="flex items-center gap-4">
          <Link
            to="/auth"
            className="text-sm font-semibold text-gray-700 transition-colors hover:text-emerald-600"
          >
            Login
          </Link>

          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              to="/auth"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-100 transition-colors hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              Get Started
            </Link>
          </motion.div>
        </div>

      </div>
    </nav>
  );
};

export default memo(Navbar);
