import React, { useState, useEffect, useRef } from "react";
import gps from "../../assets/images/gps.png";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import "./home-style.css";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import i18next from "i18next";

const DropdownMenu = ({ isOpen, options, onSelect }) => {
  return (
    <div
      className={`absolute -z-10 w-full left-0 bg-white p-2 shadow-lg rounded-lg transition-all duration-500 ease-linear ${
        isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
      }`}
      style={{
        boxShadow: isOpen
          ? "0px 4px 4px 0px #00000040, 0px 4px 4px #00000040 inset"
          : "none",
        top: "calc(100% - 5px)",
      }}
    >
      <ul className="flex flex-col space-y-2">
        {options.map((option, index) => (
          <li
            key={index}
            className="text-[#313144] font-[500] text-[0.8rem] leading-[1.2rem] cursor-pointer pb-2"
            onClick={(event) => {
              event.stopPropagation();
              onSelect(option);
            }}
            role="option"
            aria-selected={false}
          >
            {option.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

const ImageHome = ({ homeData, countryData }) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0); // Track active slide index
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const swiperRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (selectedCountry) => {
    console.log("Selected:", selectedCountry.name);
    setSelectedOption(selectedCountry.name);
    setIsOpen(false);
    const targetUrl = `/countries/${selectedCountry.id}/cities?key=home`;
    console.log("Navigating to:", targetUrl);
    navigate(targetUrl);
  };

  useEffect(() => {
    if (countryData?.data) {
      setOptions(countryData.data);
    }
  }, [countryData]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const { t } = useTranslation();
  const imageUrls = [
    homeData?.data?.image_url?.image_url,
    homeData?.data?.image_url_second?.image_url,
    homeData?.data?.image_url_third?.image_url,
  ].filter(Boolean);

  const isArabic = i18next.language === 'ar';

  // Function to navigate to specific slide
  const goToSlide = (index) => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideTo(index);
    }
  };

  // Handle slide change
  const handleSlideChange = (swiper) => {
    setActiveSlideIndex(swiper.realIndex); // Update active slide index
  };

  return (
    <div className="w-full">
      <Swiper
        effect={"fade"}
        modules={[EffectFade, Autoplay]}
        ref={swiperRef}
        loop={true}
        spaceBetween={0}
        autoplay={{
          delay: 3000,
        }}
        onSlideChange={handleSlideChange} // Add slide change event handler
      >
        {imageUrls.map((url, index) => (
          <SwiperSlide key={index} className="relative lg:h-[100vh] md:h-[105vh]" dir={isArabic ? "rtl" : "ltr"}>
            <div
              className="absolute lg:h-[100vh] inset-0 bg-cover -z-10 transition-all duration-700"
              style={{
                backgroundImage: `
                  linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                  linear-gradient(0.06deg, rgba(255, 255, 255, 0) 61.39%, #FFFFFF 98.6%),
                  url(${url})`,
                backgroundPosition: "center",
                backgroundRepeat:'no-repeat',
              }}
            />
            <div className="flex flex-col justify-center items-start lg:mt-[8rem] md:pt-[10rem] px-[6rem] relative z-10">
              <p className="text-white font-[700] text-[1.5rem]">
                {homeData?.data?.title_for_search}
              </p>
              <div className="w-[22rem] z-10 rounded-[12px] px-3 py-3 mt-[0.9rem] gap-[0.5rem] bg-[#2A66B7] flex">
                <div
                  ref={dropdownRef}
                  className="relative md:w-[100%] bg-white rounded-lg px-[1rem] flex justify-between items-center py-[0.4rem]"
                >
                  <div className="flex items-center">
                    <img src={gps} className="w-[2rem]" alt="GPS icon" />
                    <div className="flex flex-col px-[0.3rem]">
                      <p className="text-[0.7rem] leading-[1.3rem]">{t('Choose Country')}</p>
                      <p className="text-[0.8rem] leading-[1rem] text-[#3DB73D] font-[700]">
                        {selectedOption || t('Select a country')}
                      </p>
                    </div>
                  </div>
                  <button
                    className="text-[2rem] text-[#333333] focus:outline-none"
                    onClick={toggleDropdown}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                  >
                    <IoIosArrowDown
                      style={{
                        transform: isOpen ? "rotate(-180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                      }}
                    />
                  </button>
                  <DropdownMenu
                    isOpen={isOpen}
                    options={options}
                    onSelect={handleSelect}
                  />
                </div>
              </div>
              <div className="flex mt-[3.7rem] items-center gap-x-3 cursor-pointer" onClick={() => goToSlide(0)}>
                <div
                  className={`w-[1.8rem] h-[1.8rem] rounded-full flex text-center justify-center items-center ${
                    activeSlideIndex === 0 ? "bg-[#3DB73D]" : "bg-[#525252]"
                  }`}
                >
                  <img src={homeData?.data?.icon_line_1} className="w-[1.2rem]" />
                </div>
                <p
                  className={`text-[1.3rem] ${
                    activeSlideIndex === 0 ? "text-white shadow-text font-[700]" : "text-[#C4C4C4] font-[400]"
                  }`}
                >
                  {homeData?.data?.content_line_1}
                </p>
              </div>
              <div className="flex items-center mt-[1.8rem] gap-x-3 cursor-pointer" onClick={() => goToSlide(1)}>
                <div
                  className={`w-[2.5rem] h-[1.9rem] rounded-full flex text-center justify-center items-center ${
                    activeSlideIndex === 1 ? "bg-[#3DB73D]" : "bg-[#525252]"
                  }`}
                >
                  <img src={homeData?.data?.icon_line_2} className="w-[1.5rem]" />
                </div>
                <p
                  className={`w-full text-[1.2rem] ${
                    activeSlideIndex === 1 ? "text-white shadow-text font-[700]" : "text-[#C4C4C4] font-[400]"
                  }`}
                >
                  {homeData?.data?.content_line_2}
                </p>
              </div>
              <div className="flex items-center mt-[1.8em] gap-x-3 cursor-pointer" onClick={() => goToSlide(2)}>
                <div
                  className={`w-[2.4rem] h-[1.9rem] rounded-full flex text-center justify-center items-center ${
                    activeSlideIndex === 2 ? "bg-[#3DB73D]" : "bg-[#525252]"
                  }`}
                >
                  <img src={homeData?.data?.icon_line_3} className="w-[1.5rem]" />
                </div>
                <p
                  className={`w-full text-[1.2rem] ${
                    activeSlideIndex === 2 ? "text-white shadow-text font-[700]" : "text-[#C4C4C4] font-[400]"
                  }`}
                >
                  {homeData?.data?.content_line_3}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageHome;