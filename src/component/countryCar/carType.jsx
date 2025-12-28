import React, { useState } from "react";
import useFetchData from "../../hooks/useFetchData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { useTranslation } from "react-i18next";

const CarType = ({
  countryId,
  onCarKindSelect,
  cityId,
  pickupPlaceId,
  dropoffPlaceId,
  cityCar,
  pickupDate,
  dropoffDate
}) => {
  const { data: carKind } = useFetchData(
    `cars/filters?country_id=${countryId}&city_id=${cityId}&pickup_place=${pickupPlaceId}&droppoff_place=${dropoffPlaceId}&pickup_date=${pickupDate}&dropoff_date=${dropoffDate}`
  );
  const [selectedButton, setSelectedButton] = useState(null);
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language; // Get current language code

  // Filter out car types with count of 0
  const carTypes = carKind?.carKind?.filter(carType => carType.counts > 0) || [];

  const fetchAllCars = () => {
    setSelectedButton(null);
    onCarKindSelect(null);
  };

  const handleCarKindSelect = (id) => {
    setSelectedButton(id);
    onCarKindSelect(id);
  };

  // Function to get the translated name based on current language
  const getTranslatedName = (nameObj) => {
    // Default to English if translation for current language doesn't exist
    return nameObj?.[currentLanguage] || nameObj?.en || '';
  };
// If cityCar is 0, don't render any buttons
if (cityCar?.data?.length === 0) {
  return null;
}
  return (
    <div className="lg:container lg:mx-auto lg:mt-[5rem] md:mt-[12rem] mt-[9rem] lg:w-[60%] w-full px-4">
      {/* Mobile & Tablet - Swiper */}
      <div className="lg:hidden">
        <Swiper
          spaceBetween={10}
          slidesPerView={3}
          className="h-[3rem]"
          breakpoints={{ 768: { slidesPerView: 4 } }}
        >
          <SwiperSlide>
            <button
              onClick={fetchAllCars}
              className={`h-[2rem] rounded-lg w-full border ${
                selectedButton === null
                  ? "bg-secondary text-white"
                  : "bg-white text-secondary border-secondary"
              } text-[1rem] leading-[1.6rem] font-[700]`}
            >
              {t("All Cars")}
            </button>
          </SwiperSlide>

          {carTypes?.map((carType) => (
            <SwiperSlide key={carType.id}>
              <button
                onClick={() => handleCarKindSelect(carType.id)}
                className={`h-[2rem] text-nowrap rounded-lg w-full border ${
                  selectedButton === carType.id
                    ? "bg-secondary text-white"
                    : "bg-white text-secondary border-secondary"
                } text-[1rem] font-[700]`}
              >
                {getTranslatedName(carType?.name)}
                <span className="font-[400]"> {carType?.counts}</span>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop - Grid Layout */}
      <div className="hidden lg:block">
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={fetchAllCars}
            className={`h-[2rem] w-[8rem] rounded-lg border ${
              selectedButton === null
                ? "bg-secondary text-white"
                : "bg-white text-secondary border-secondary"
            } text-[1.1rem] leading-[1.6rem] font-[700]`}
          >
            {t('All Cars')}
          </button>

          {carTypes?.map((carType) => (
            <button
              key={carType?.id}
              onClick={() => handleCarKindSelect(carType?.id)}
              className={`h-[2rem] w-[8rem] rounded-lg border ${
                selectedButton === carType.id
                  ? "bg-secondary text-white"
                  : "bg-white text-secondary border-secondary"
              } text-[1.1rem] font-[700]`}
            >
              {getTranslatedName(carType?.name)}
              <span className="font-[400]"> {carType?.counts}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarType;