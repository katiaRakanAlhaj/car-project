import React, { useState, useEffect, useRef } from "react";
import gps from "../../assets/images/gps.png";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import "./home-style.css";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { EffectFade, Autoplay } from "swiper/modules";

const DropdownMenu = ({ isOpen, options, onSelect }) => {
  return (
    <div
      className={`absolute -z-10 w-full left-0 bg-white p-2 shadow-lg rounded-lg transition-all duration-500 ease-linear${
        isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
      }`}
      style={{
        boxShadow: isOpen
          ? "0px 4px 4px 0px #00000040, 0px 4px 4px #00000040 inset"
          : "none",
        top: "calc(100% - 5px)",
      }}
    >
      <ul className="flex flex-col space-y-2 py-2">
        {options.map((option, index) => (
          <li
            key={index}
            className="text-[#313144] font-[500] text-[0.8rem] leading-[1.2rem] cursor-pointer pb-2"
            onClick={() => onSelect(option)}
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

const ImageHomeMobile = ({ homeData, countryData }) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0); // Track active slide index
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const swiperRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (selectedCountry) => {
    console.log("Selected:", selectedCountry);
    setSelectedOption(selectedCountry.name);
    setIsOpen(false);
    navigate(`/countries/${selectedCountry.id}/cities?key=home`);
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

  // Handle slide change
  const handleSlideChange = (swiper) => {
    setActiveSlide(swiper.realIndex); // Update active slide index
  };

  const { t } = useTranslation();
  const imageUrls = [
    homeData?.data?.image_url?.image_url,
    homeData?.data?.image_url_second?.image_url,
    homeData?.data?.image_url_third?.image_url,
  ].filter(Boolean);

  const goToSlide = (index) => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideTo(index);
    }
  };

  return (
    <div className="w-full relative">
      <Swiper
        ref={swiperRef}
        effect={"fade"}
        modules={[EffectFade, Autoplay]}
        autoplay={{
          delay: 3000,
        }}
        loop={true}
        spaceBetween={0}
        onSlideChange={handleSlideChange} // Add slide change handler
      >
        {imageUrls.map((url, index) => (
          <SwiperSlide key={index} className="relative">
            <div
              className="absolute inset-0  object-cover -z-10 transition-all duration-700"
              style={{
                backgroundImage: `
                  linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                  url(${url})`,
                backgroundPosition: "center",
              }}
            />
            <div className="flex flex-col justify-center items-start mt-[8rem] px-4 md:px-6">
              <p className="text-white font-bold text-[1.3rem] md:text-[2.3rem]">
                {homeData?.data?.title_for_search}
              </p>
              <div className="w-full z-10 rounded-[12px] px-3 py-3 mt-[0.9rem] gap-[0.5rem] bg-[#2A66B7] flex">
                <div
                  ref={dropdownRef}
                  className="relative w-full bg-white rounded-lg px-[1rem] flex justify-between items-center py-[0.4rem]"
                >
                  <div className="flex items-center">
                    <img src={gps} className="w-[2rem]" alt="GPS icon" />
                    <div className="flex flex-col px-[0.3rem]">
                      <p className="text-[0.8rem] leading-[1.3rem]">{t('Choose Country')}</p>
                      <p className="text-[0.9rem] leading-[1rem] text-[#3DB73D] font-bold">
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
              <div className="flex flex-col mt-[0.8rem] items-start mb-[2rem]">
                {[1, 2, 3].map((index) => (
                  <div 
                    key={index} 
                    className={`flex items-center mt-[1.5rem] gap-x-3 cursor-pointer transition-all duration-300 ${
                      activeSlide === index - 1 ? 'opacity-100' : 'opacity-70'
                    }`}
                    onClick={() => goToSlide(index - 1)}
                  >
                    <div 
                      className={`w-[3rem] h-[2rem] rounded-full flex text-center justify-center items-center transition-all duration-300 ${
                        activeSlide === index - 1 
                          ? 'bg-[#3DB73D] shadow-lg shadow-[#3DB73D]/50' 
                          : 'bg-[#525252]'
                      }`}
                    >
                      <img src={homeData?.data[`icon_line_${index}`]} className="w-[1rem]" />
                    </div>
                    <p className={`w-full font-[400] text-[1rem] transition-all duration-300 ${
                      activeSlide === index - 1 
                        ? 'text-white font-bold' 
                        : 'text-[#C4C4C4]'
                    }`}>
                      {homeData?.data[`content_line_${index}`]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageHomeMobile;