import React from "react";
import "remixicon/fonts/remixicon.css";
import { Link } from "react-router-dom";
const FrontendIntro = () => {
  return (
    <div className="flex justify-center pr-6 pt-5">
      <div className="bg-white rounded-xl border border-gray-300">
        <div className="flex justify-between  p-2 gap-70 ">
          <div className=" flex text-sm text-gray-500">
            <i className="ri-arrow-left-line"></i>
            <Link to="/"> All Roadmaps</Link>
          </div>
          <div className="flex gap-1">
            <i className="ri-bookmark-line pr-5 flex items-center text-gray-400"></i>
            <div className="bg-gray-300 px-3 py-1 font-semibold rounded-lg">
              <i className="ri-calendar-line"></i>
              Schedule Learning Time
            </div>
            <div className=" bg-amber-400 px-3 py-1 font-semibold rounded-lg">
              <i className="ri-arrow-down-line"></i>
              Download
            </div>
            <div className=" bg-amber-400 px-3 py-1 font-semibold rounded-lg">
              <i className="ri-share-line"></i>Share
            </div>
          </div>
        </div>
        <div className="px-5 py-12 ">
          <h1 className="font-bold text-5xl">Frontend Developer</h1>
          <h1 className="pt-2 text-lg text-gray-400">
            Step by step guide to becoming a modern frontend developer in 2025
          </h1>
        </div>
        <div className="flex justify-between">
          <div className="flex py-2">
            <h1 className="px-4 text-gray-400">Roadmap</h1>
            <h1 className="px-4 text-gray-400">Projects</h1>
            <h1 className="px-4 text-gray-400">AI Tutor</h1>
          </div>
          <div className="flex py-2 pr-3">
            <h1 className="px-4 text-gray-400">Personalize</h1>
            <h1 className="px-3 bg-amber-100 rounded-2xl">New</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrontendIntro;
