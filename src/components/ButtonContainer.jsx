import React from "react";
import Button from "./Button";
const roles = [
  "Frontend",
  "Backend",
  "Full Stack",
  "DevOps",
  "Data Analyst",
  "AI Engineer",
  "AI and Data Scientist",
  "Data Engineer",
  "Android",
  "Machine Learning",
  "PostgreSQL",
  "iOS",
  "Blockchain",
  "QA",
  "Software Architect",
  "Cyber Security",
  "UX Design",
  "Technical Writer",
  "Game Developer",
  "Server Side Game Developer",
  "MLOps",
  "Product Manager",
  "Engineering Manager",
  "Developer Relations",
  "BI Analyst",
  "+ Create your own Roadmap",
];

const ButtonContainer = () => {
  return (
    <section className="bg-[#0f172a] text-white py-16 px-6 flex justify-center">
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-start">
          {roles.map((role, index) => (
            <Button key={index} role={role} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ButtonContainer;
