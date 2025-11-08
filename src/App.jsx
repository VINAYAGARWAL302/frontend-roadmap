import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./components/NavBar";

const App = () => {
  return (
    <div className="bg-[#0f172a] h-screen">
      <NavBar />
      <Outlet></Outlet>
    </div>
  );
};

export default App;
