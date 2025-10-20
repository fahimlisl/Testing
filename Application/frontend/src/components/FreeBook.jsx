import React from "react";
import list from "../../public/index.json";

// import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Cards from "./Cards";
function FreeBook() {
  const filterData = list.filter((data) => data.category === "Free");

  console.log(filterData);

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <div className="navbar bg-base-100">
        <h1>Free coursees</h1>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptas
          veniam iste vitae, inventore tempora minima repellendus ab recusandae
          quia aliquid, magni error. Exercitationem, autem quaerat. Sapiente,
          corporis laborum amet inventore reprehenderit labore ducimus cumque.
        </p>
      </div>
      <div>
        <Slider {...settings}>
          {filterData.map((item) => {
            <Cards item={item} key={item.id} />;
          })}
        </Slider>
      </div>
    </>
  );
}

export default FreeBook;
