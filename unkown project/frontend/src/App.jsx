import React from "react";
import Navbar from "./Navbar.jsx";
import { Outlet } from "react-router-dom";
function App() {
  return (
    <>
      <Navbar></Navbar>
      <div className="detail">
        <Outlet />
      </div>
    </>
  );
}

export default App;
