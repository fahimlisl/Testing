import React from "react";
import Navbar from "./Navbar.jsx";

function HeroSection() {
  return (
    <section className="heroSection" id="heroSection">
      <Navbar />
      <div className="container">
        <div className="banner">
          <div className="largBox">
            <h1 className="title">Belicious</h1>
          </div>
          <div className="combined_boxes">
            <div className="imageBox">
              <img src="/hero1.png" alt="hero1" />
            </div>
            <div className="textAndLogo">
              <div className="textWithSvg">
                <h1 className="title">Food</h1>
                <h1 className="title dishes_title">Dishes</h1>
                <img src="/threelines.svg" alt="three" />
              </div>
              <img src="/logo.svg" alt="logo" className="logo" />
            </div>
          </div>
        </div>
        <div className="banner">
          <div className="imgBox">
            <img src="/hero2" alt="hero2" />
          </div>
          <h1 className="title title">Dishes</h1>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
