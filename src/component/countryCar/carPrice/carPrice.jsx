import { useRef, useState } from "react"; // Import useState
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CarPrice = ({
  selectedCar,
  duration,
  totalCost,
  ownerPercentage,
  webPercentage,
  selectedInsurance,
  totalCostWithInsurance,
  pickupDate,
  dropoffDate,
  bookedMessage,
  isBooked,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0); // State to track the current slide
  const sliderRef = useRef(null); // Ref to access the Slider instance

  const getCurrencySymbol = (currency) => {
    switch (currency) {
      case "USD":
        return "$"; // US Dollar
      case "AED":
        return "AED"; // UAE Dirham
      default:
        return currency; // Fallback to currency code if not recognized
    }
  };
  const images = selectedCar.images; // Get images for the selected car
  const { t } = useTranslation();

  const settings = {
    arrows: false,
    dots: false,
    infinite: images.length > 1, // Enable infinite scrolling only if more than one image
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: images.length > 1, // Enable autoplay only if more than one image
    autoplaySpeed: 3000, // Delay between slides in milliseconds
    beforeChange: (current, next) => setCurrentSlide(next), // Update current slide index
  };

  const handleThumbnailClick = (index) => {
    setCurrentSlide(index); // Update the current slide index
    sliderRef.current.slickGoTo(index); // Move the slider to the selected slide
  };
  const formatPrice = (price) => {
    if (typeof price !== 'number') return price;
    return price.toFixed(2);
  };

  return (
    <div className="backdrop-blur-[50px] bg-[#FFFFFF] lg:rounded-lg py-2 px-4">
      <h1 className="text-[#333333] font-[700] text-center text-[1.8rem] leading-[2.8rem]">
        {selectedCar?.brand?.name}
      </h1>
      <div className="w-[100%] px-[3rem]">
     <div>
         <Slider ref={sliderRef} className="w-full rounded-lg" {...settings}>
          {images.map((img, index) => (
            <div
              className="w-full h-[15rem]  flex items-center justify-center bg-white"
              key={index}
            >
              <img
                className="h-full w-full object-contain rounded-lg"
                src={img.image_url} // Use image_url from the passed images
              />
            </div>
          ))}
        </Slider>
     </div>
        <div className="flex items-center overflow-x-auto">
          {images.map((img, index) => (
            <div
              className={`w-[5rem] h-[5rem] flex items-center justify-center bg-white cursor-pointer`}
              key={index}
              onClick={() => handleThumbnailClick(index)} // Handle thumbnail click
            >
              <img
                className="w-full h-full object-contain rounded-lg"
                src={img.image_url} // Use image_url from the passed images
              />
            </div>
          ))}
        </div>
      </div>
      <h1 className="font-[700] text-[#525252] text-[1.5rem] mt-[2rem] leading-[2.2rem]">
       {t('Cost')}
      </h1>
      <div className="md:flex justify-between">
        <div className="flex flex-col">
          <p className="text-[#333333] font-[700] text-[1rem] leading-[1.8rem]">
            {t("Rent for")} {duration} {t("days")}
          </p>
          <p className="text-[#333333] font-[400] text-[1rem] leading-[1.6rem]">
            <span className="font-bold text-lg">{t('From')}</span> {pickupDate}{" "}
            <span className="font-bold text-lg">{t('To')}</span> {dropoffDate}
          </p>
        </div>
        <div>
          <p className="text-primary font-[700] text-[1.2rem] leading-[1.8rem]">
          {formatPrice(totalCost)}&nbsp;{getCurrencySymbol(selectedCar.currencies)}
          </p>
        </div>
      </div>
      <div className="border-b-[0.5px] border-dashed border-[#666666] my-2 w-full"></div>
      <h1 className="text-[#333333] font-[700] text-[1.5rem] leading-[2.2rem] mb-2">
        {t('Other')}
      </h1>
      <div className="flex justify-between items-start w-full">
        <div className="text-[rgb(51,51,51)] font-[700] text-[1.2rem] leading-[1.8rem] w-full">
          {selectedInsurance && (
            <div className="flex justify-between">
              <p className="text-[#333333] font-[400] text-[1rem] leading-[1.5rem]">
                {selectedInsurance.insurance_type}
              </p>
              <p className="text-[#333333] font-[400] text-[1rem] leading-[1.5rem]">
              {selectedInsurance.price} {getCurrencySymbol(selectedCar.currencies)}
              </p>
            </div>
          )}
          <div className="border-b-[0.5px] border-solid border-[#333333] my-2 w-full"></div>
          {/* <p>Total</p>
          <div className="text-primary font-[700] text-[1.2rem] flex flex-col items-end">
            <p>
              {totalCost}&nbsp;{selectedCar.currencies}
            </p>
          </div> */}
        </div>
      </div>
      {/* <div className="border-b-[0.5px] border-dashed border-[#666666] my-2 w-full"></div> */}
      <div className="flex items-center justify-between py-4">
        <div className="flex flex-col">
          <p className="text-[1rem] leading-[1.5rem] text-[#333333] font-[400]">
            {t("To pay now on the website")}
          </p>
          <p className="text-[#666666] font-[400] text-[0.8rem] leading-[1.3rem]">
            {selectedCar.whenPickupPaymentMethod?.map((method, index) => (
              <span key={method.id}>
                {method.name}
                {index < selectedCar.whenPickupPaymentMethod.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        </div>
        <div className="flex items-center">
          <p className="text-[#333333] font-[700] text-[1.1rem] leading-[1.6rem]">
          {formatPrice(ownerPercentage)}&nbsp;{getCurrencySymbol(selectedCar.currencies)}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between py-4">
        <div className="flex flex-col">
          <p className="text-[1rem] leading-[1.5rem] text-[#333333] font-[400]">
            {t("To pay when picking up the car")}
          </p>
        </div>
        <div className="flex items-center">
          <p className="text-[#333333] font-[700] text-[1.1rem] leading-[1.6rem]">
          {formatPrice(webPercentage)}&nbsp;{getCurrencySymbol(selectedCar.currencies)}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between py-4">
        <div className="flex flex-col">
          <p className="text-[1rem] leading-[1.5rem] text-[#333333] font-[400]">
            {t("+ refundable deposit")}
          </p>
          <p className="text-[#666666] font-[400] text-[0.8rem] leading-[1.3rem]">
            {selectedCar.deposit_methpd_id?.map((method, index) => (
              <span key={method.id}>
                {method.name}
                {index < selectedCar.deposit_methpd_id.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        </div>
        <div className="flex items-center">
          <p className="text-[#333333] font-[700] text-[1.1rem] leading-[1.6rem]">
          {selectedCar?.deposit}&nbsp;{getCurrencySymbol(selectedCar.currencies)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CarPrice;