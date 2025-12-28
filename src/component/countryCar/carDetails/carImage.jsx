import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CarImage = ({ cityCar }) => {
  // Check if cityCar has data
  if (!cityCar || !cityCar.images || cityCar.images.length === 0) {
    return null; // Handle case with no images
  }

  const images = cityCar.images; // Get images for the selected car

  // Slider settings for the car
  const settings = {
    arrows: false,
    dots: false,
    infinite: images.length > 1, // Enable infinite scrolling only if more than one image
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: images.length > 1, // Enable autoplay only if more than one image
    autoplaySpeed: 3000, // Delay between slides in milliseconds
  };

  return (
    <div className="">
      <div className="slider-container">
        <Slider className="w-full rounded-lg" {...settings}>
          {images.map((img, index) => (
            <div className="w-[20rem] lg:h-[22rem] h-[17rem] bg-white lg:mb-0 -mb-2" key={index}>
              <img
                className="lg:w-full lg:h-full object-contain lg:rounded-lg"
                src={img.image_url} // Use image_url from the passed images
                alt={`Car Image ${index + 1} of ${cityCar.make} ${cityCar.model}`}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default CarImage;