import React from "react";
import BackgroundText from "./backgroundText";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
const CountryInHome = ({ showBackgroundText = true ,countryData}) => {
  const {t} = useTranslation();
  return (
    <div className="relative">
      {showBackgroundText && <BackgroundText />}
      <h1 className="text-center mt-[3rem] mb-[1.5rem] font-[700] text-[2rem] text-primary">
       {t('CHOOSE COUNTRY')}
      </h1>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-x-8 gap-y-8">
          {countryData?.data?.map((country) => (
            <Link to={`/countries/${country.id}/cities?key=home`} key={country.id}>
            <div className="image-container relative" key={country.id}>
              <div className="back-image" />
              <div className="front-image-container">
                <img src={country.image_url} alt="Front Image" className="front-image" />
                <div className="absolute inset-0 rounded-t-xl" style={{ background: ' linear-gradient(180deg, rgba(0, 0, 0, 0) 60.45%, #002B53' }}></div>
                <p className="city text-nowrap">{country.name}</p>
                <div className="overlay" />
                <div className="image-text">
                  <div className="price">
                    <p className="font-[700]">{country.car_count}</p>
                    <p>{t('cars')}</p>
                  </div>
                </div>
              </div>
            </div>
           </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CountryInHome;
