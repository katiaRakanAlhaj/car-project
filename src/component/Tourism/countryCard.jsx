import i18next from "i18next";
import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export const CountryCard = ({ data, isFullWidth }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const isArabic = i18next.language === 'ar';

  const handleSeeMoreClick = () => {
    navigate(`/countries/${data.id}/cities?key=tourism`);
  };

  return (
    <div className={`lg:col-span-1 ${isFullWidth ? 'lg:col-span-2' : 'lg:col-span-1'} relative`}>
      <img
        src={data.image_url}
        className={`w-full lg:h-[30rem] object-cover rounded-lg`}
      />
      <div className="absolute inset-0 bg-gradient-to-l from-[#006FD600] to-[#001324cc] rounded-lg"></div>
      <div className={`absolute top-[3rem] ${isArabic ? 'right-[2rem]' : 'left-[2rem]'} transform text-white p-2`}>
        <h1 className="text-white font-[700] text-[1.8rem] leading-[3rem]">
          {data.name}
        </h1>
        <p className="font-[400] lg:text-[1.1rem] text-[0.8rem] line-clamp-4">
          {data.description}
        </p>
        <button
          onClick={handleSeeMoreClick}
          style={{
            background: "linear-gradient(90deg, #3DB73D 0%, #1B511B 100%)",
          }}
          className={`font-[700] flex text-center items-center justify-center text-[1.2rem] ${i18next.language == "ger" || i18next.language == "ru"?"w-[14rem]":"w-[8rem]"} h-[2.5rem] rounded-3xl absolute top-[15rem]`}
        >
          <p>{t('See More')}</p>
        </button>
      </div>
    </div>
  );
};
