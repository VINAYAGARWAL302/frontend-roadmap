import React from "react";

const FrontendRoadmap = ({ setToggle, toggle }) => {
  const topics = [
    "How does the Internet work?",
    "What is HTTP?",
    "What is Domain Name?",
    "What is hosting?",
    "DNS and how it works?",
    "Browsers and how they work?",
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-6 py-16">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
          🚀 Front-end Developer Roadmap
        </h1>
        <p className="text-gray-700 text-lg max-w-xl mx-auto">
          Follow this guided path to become a professional front-end developer —
          learn the core web technologies step by step.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-10 max-w-6xl w-full">
        <div className="flex flex-col gap-6 max-w-sm w-full">
          <div className="border rounded-xl p-5 bg-white shadow-md hover:shadow-lg transition-all">
            <h3 className="font-semibold text-gray-800 mb-3">🧭 Legend</h3>
            <ul className="space-y-2 text-gray-700">
              <li>
                <span className="inline-block w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                Personal Recommendation
              </li>
              <li>
                <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                Alternative Option
              </li>
              <li>
                <span className="inline-block w-3 h-3 bg-gray-400 rounded-full mr-2"></span>
                Order not strict on roadmap
              </li>
            </ul>
          </div>

          <button className="px-5 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-all shadow-md">
            🌱 Visit Beginner Friendly Version
          </button>

          <div className="border rounded-xl p-5 bg-white shadow-md hover:shadow-lg transition-all">
            <h3 className="font-semibold text-gray-800 mb-3">
              🔗 Related Roadmaps
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>✅ JavaScript Roadmap</li>
              <li>✅ React Roadmap</li>
              <li>✅ TypeScript Roadmap</li>
              <li>✅ Node.js Roadmap</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 w-full max-w-md">
          <div className="text-xl font-bold text-gray-900 bg-yellow-400 px-8 py-3 rounded-lg border-2 border-black shadow-md">
            Internet
          </div>

          <div className="space-y-3 w-full">
            {topics.map((topic, i) => (
              <div
                key={i}
                className="bg-yellow-200 text-gray-900 border border-black px-5 py-3 rounded-lg flex justify-between items-center shadow-sm hover:shadow-lg hover:translate-x-1 hover:bg-yellow-300 transition-all cursor-pointer"
                onClick={() => setToggle(!toggle)}
              >
                <span className="font-medium">{topic}</span>
                <span className="text-purple-600 text-xl font-bold">✔</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 text-gray-700 text-center max-w-2xl">
        <p className="text-base leading-relaxed">
          💡 <strong>HTML, CSS, and JavaScript</strong> are the backbone of web
          development. Practice by building projects and exploring real-world
          examples to truly master them.
        </p>
      </div>
    </div>
  );
};

export default FrontendRoadmap;
