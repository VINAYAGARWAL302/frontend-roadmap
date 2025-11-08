import React, { useState } from "react";
import FrontendIntro from "../components/FrontendIntro";
import SideInfo from "../components/SideInfo";
import FrontendRoadmap from "../components/FrontendRoadmap";

const Frontend = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <div className="bg-gray-100 h-screen">
      <FrontendIntro />
      <FrontendRoadmap toggle={toggle} setToggle={setToggle} />
      {toggle && <SideInfo toggle={toggle} setToggle={setToggle} />}
    </div>
  );
};

export default Frontend;
