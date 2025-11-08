import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav
      className="bg-[#0f172a] pt-8 text-gray-400 px-6 py-4 flex items-center justify-around
    "
    >
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="bg-white p-2 h-6 rounded flex items-center">
            <Link to="/">
              <span className="text-black font-extrabold text-lg">r.</span>
            </Link>
          </div>
          <button className="text-gray-300 text-2xl focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>

        <ul className="hidden md:flex items-center space-x-6">
          <li className="hover:text-white cursor-pointer">Roadmaps ▾</li>
          <li className="hover:text-white cursor-pointer">AI Tutor ▾</li>
          <li className="hover:text-white text-yellow-400 font-bold cursor-pointer">
            ⚡Upgrade to Pro
          </li>
        </ul>
      </div>

      <div className="flex items-center space-x-6">
        <button className="text-gray-400 hover:text-white">Login</button>
        <button className="bg-linear-to-r from-[#2563eb] to-[#3b82f6] text-white px-4 py-2 rounded-full font-medium hover:opacity-90 transition">
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
