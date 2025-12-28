import React from "react";
import { Link, useParams } from "react-router-dom";
import useFetchData from "../../hooks/useFetchData";

const CityInCountryInTourism = () => {
  const { countryId } = useParams();
  const { data: countryData } = useFetchData("countries");
  const { data: cityData } = useFetchData(`countries/${countryId}/cities`);

  // Find the specific country based on countryId
  const currentCountry = countryData?.data?.find(country => country.id === parseInt(countryId));

  return (
    <>
      <div className="w-full md:h-[60svh] relative">
              {/* Mobile background with gradient */}

        {currentCountry && (
          <div>
            <div
              className="absolute inset-0 bg-cover -z-10 transition-all duration-700 block lg:hidden"
              style={{
                backgroundImage: `
                  linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                  linear-gradient(0.06deg, rgba(255, 255, 255, 0) 61.39%, #FFFFFF 98.6%),
                  url(${currentCountry.image_url})`,
                backgroundPosition: 'center top',
                backgroundRepeat: 'no-repeat',
              }}
            />
             {/* Desktop background with gradient */}
          <div
            className="absolute bg-cover inset-0 -z-10 transition-all duration-700 hidden lg:block"
            style={{
              backgroundImage: `
                                linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                                linear-gradient(0.06deg, rgba(255, 255, 255, 0) 61.39%, #FFFFFF 98.6%),
                                url(${currentCountry.image_url})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          />
            <div className="flex flex-col justify-center items-start pt-[10rem] px-[6rem]">
              <div className="about-us pt-2">
                <span
                  data-title={currentCountry?.name}
                  className="font-[700] text-[5rem] text-transparent relative tracking-[0.4rem]"
                >
                  {currentCountry?.name}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="relative mt-3">
        <h1 className="text-center mt-[1.8rem] mb-[1.5rem] font-[700] text-[2rem] text-primary">
          CHOOSE CITY
        </h1>
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-x-8 gap-y-8">
            {cityData?.data?.map((city) => (
              <Link to={`/countries/${countryId}/cities/${city.id}/cars`} key={city?.id}>
                <div className="image-container relative">
                  <div className="back-image" />
                  <div className="front-image-container">
                    <img src={city?.image_url} alt="Front Image" className="front-image" />
                    <div
                      className="absolute inset-0 rounded-t-xl"
                      style={{
                        background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 60.45%, #002B53)",
                      }}
                    />
                    <p className="city">{city.name}</p>
                    <div className="overlay" />
                    <div className="image-text">
                      <p className="price">{city.car_count}</p>
                      <p className="car">{city.description}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default CityInCountryInTourism;