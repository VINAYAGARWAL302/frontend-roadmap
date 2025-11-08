import React from "react";

const SectionSepration = ({ label = "Role-based Roadmaps" }) => {
  return (
    <div className="relative flex items-center justify-center w-full my-16 mb-10">
      {/* Divider line */}
      <div className="absolute inset-x-0 h-px bg-gray-700"></div>

      {/* Label */}
      <span className="relative bg-[#0f172a] px-4 py-0 text-gray-400 border border-gray-700 rounded-lg text-sm">
        {label}
      </span>
    </div>
  );
};

export default SectionSepration;
