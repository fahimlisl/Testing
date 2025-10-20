import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
function About() {
  return (
    <>
      <section className="about" id="about">
        <div className="contianer">
          <div className="banner">
            <div className="top">
              <h1 className="heading">About us</h1>
              <p>the only this we are series is aboput fodo</p>
            </div>
            <p className="mid">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nesciunt
              animi praesentium molestias. Numquam debitis perferendis dolore
              similique, voluptates veniam minima enim dicta cumque!
            </p>
            <Link to={"/"}>
              Exploser menu{" "}
              <span>
                <HiOutlineArrowNarrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img src="/about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
