import React from "react";
import HeroSection from "../components/HeroSection.jsx";
import About from "../components/About.jsx";
import Qualities from "../components/Qualities.jsx";
import Menu from "../components/Menu.jsx";
import Reservation from "../components/Reservation.jsx";
function Home() {
  return (
    <>
      <HeroSection />
      <About />
      <Qualities></Qualities>
      <Menu />
      <Reservation />
    </>
  );
}

export default Home;
