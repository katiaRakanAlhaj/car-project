import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function RestaurantSlider({ images }) { // Accept images as a prop
  const settings = {
    dots: false,
    infinite: images.length > 1, // Enable infinite scrolling only if more than one image
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: images.length > 1, // Enable autoplay only if more than one image
    autoplaySpeed: 3000, // Delay between slides in milliseconds
  };

  if (images.length === 0) {
    return <div>No images available</div>; // Handle case with no images
  }

  return (
    <div className="slider-container">
      <Slider className="w-[100%] h-[20rem] rounded-lg my-4" {...settings}>
        {images.map((img, index) => (
          <div key={index}>
            <img 
              className="w-full h-[20rem] object-cover rounded-lg my-4" 
              src={img.image_url} // Use image_url from the passed images
              alt={`Slide ${index + 1}`} 
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default RestaurantSlider;