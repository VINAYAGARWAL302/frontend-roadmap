import React, { useEffect } from "react";
import ResourceTag from "./ResourceTag";

const SideInfo = ({ toggle, setToggle }) => {
  useEffect(() => {
    if (toggle) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [toggle]);
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          toggle ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setToggle(false)}
      ></div>
      <div
        className={`fixed top-0 right-0 h-full shadow-2xl z-50 transform transition-transform duration-300 ease-in-out w-2/5 bg-amber-50 
        ${toggle ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6 space-y-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm bg-gray-100 rounded-md font-medium">
                🌐 Resources
              </button>
              <button className="px-3 py-1 text-sm bg-gray-100 rounded-md font-medium">
                🤖 AI Tutor
              </button>
            </div>
            <div>
              <span className="px-2 py-1 text-sm bg-gray-100 rounded-md">
                ● Pending
              </span>
            </div>
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900">
            How Does The Internet Work
          </h1>

          <p className="text-gray-700 leading-relaxed">
            The internet is a global network connecting computers and devices
            for information sharing. Enables browsing, email, streaming, and
            communication through interconnected systems. Acts as worldwide
            infrastructure facilitating access to online resources and services.
          </p>

          <p className="text-gray-700">
            Visit the following resources to learn more:
          </p>

          <div className="border-l-4 border-green-500 pl-4 space-y-3">
            <h3 className="text-green-700 font-medium flex items-center gap-2">
              💚 Free Resources
            </h3>
            <ResourceTag type="Article" title="Introduction to Internet" />
            <ResourceTag type="Article" title="How does the Internet Work?" />
            <ResourceTag
              type="Article"
              title="How Does the Internet Work? MDN Docs"
            />
            <ResourceTag
              type="Video"
              title="How the Internet Works in 5 Minutes"
            />
          </div>

          <div className="border-l-4 border-blue-500 pl-4 space-y-3">
            <h3 className="text-blue-700 font-medium flex items-center gap-2">
              ⚡ Your personalized AI tutor
            </h3>
            <ResourceTag type="Article" title="How does the Internet Work?" />
          </div>

          <div className="border-l-4 border-purple-500 pl-4 space-y-3">
            <h3 className="text-purple-700 font-medium flex items-center gap-2">
              ⭐ Premium Resources
            </h3>
            <ResourceTag
              type="Course"
              discount="20% Off"
              title="Scrimba - Frontend Developer Career Path"
            />
          </div>

          <div className="bg-gray-50 border rounded-lg p-4 text-sm text-gray-600">
            <strong className="block text-gray-800 mb-1">
              Note on Premium Resources
            </strong>
            These are optional paid resources vetted by the roadmap team.
            <br />
            If you purchase a resource, we may receive a small commission at no
            extra cost to you. This helps us offset the costs of running this
            site and keep it free for everyone.
          </div>

          <div className="flex justify-center items-center text-gray-500 text-sm">
            <span>💡 Help us add resources to this topic</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideInfo;
