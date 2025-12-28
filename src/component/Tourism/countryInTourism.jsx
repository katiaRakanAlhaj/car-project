import React, { useState } from "react";
import { CountryCard } from "./countryCard";
import PlaceInCountry from "./placesInCountry";
const CountryInTourism = ({countryData}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  return (
    <div className="mt-[4rem]">
      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {countryData?.data?.map((country,index) => (
            <CountryCard
              key={country.id} // Use country.id for unique keys
              data={country}
              isFullWidth={index === 0 || index === countryData.data.length }             />

              // isFullWidth={index === 0 || index === countryData.data.length - 1}             />
          ))}
        </div>
      </div>
      <PlaceInCountry isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} country={selectedCountry} />
    </div>
  );
};

export default CountryInTourism;