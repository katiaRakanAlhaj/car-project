import React from 'react';
import { useTranslation } from 'react-i18next';
const CityGrid = ({ cityData, handleCityClick , keyParam }) => {
  const {t} = useTranslation();
  return (
    <div className="relative mt-3">
      <h1 className="text-center mt-[1.8rem] mb-[1.5rem] font-[700] text-[2rem] text-primary">
        {t('CHOOSE CITY')}
      </h1>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-x-8 gap-y-8">
          {cityData?.data?.map((city) => (
            <div 
              className="image-container relative cursor-pointer" 
              key={city.id} 
              onClick={() => handleCityClick(city)}
            >
              <div className="back-image" />
              <div className="front-image-container">
                <img src={city?.image_url} alt="Front Image" className="front-image" />
                <div
                  className="absolute inset-0 rounded-t-xl"
                  style={{
                    background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 60.45%, #002B53)",
                  }}
                />
                <p className="city text-nowrap">{city.name}</p>
                <div className="overlay" />
                
                <div className="overlay" />
                {keyParam !== 'tourism' && (
                  <div className="image-text">
                    <div className="price">
                      <p className="font-[700]">{city.car_count}</p>
                      <p>{t('cars')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CityGrid;