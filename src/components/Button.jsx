import React from "react";
import { Link } from "react-router-dom";

const Button = ({ role, index }) => {
  return (
    <div>
      <Link
        to={`/${role}`}
        key={index}
        className={`w-70 flex items-center justify-between text-gray-300 bg-[#11182b] border border-gray-700 rounded-lg px-5 py-3 text-left hover:bg-[#1e293c] transition ${
          role.startsWith("+") ? "border-dashed text-gray-400" : ""
        }`}
      >
        <span>{role}</span>
        {!role.startsWith("+") && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4 opacity-50"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 6.75L9 15l-2.25-2.25"
            />
          </svg>
        )}
      </Link>
    </div>
  );
};

export default Button;
