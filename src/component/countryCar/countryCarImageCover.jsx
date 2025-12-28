import React from "react";
import Select from "./select";
import useIsMobile from "../../hooks/useIsMobile";
import SelectMobile from "./selectMobile";

const CountryCarImageCover = ({
  currentCity,
  countryId,
  cityId,
  onPickupSelect,
  onDropoffSelect,
  onPickupDateSelect,
  onDropoffDateSelect,
  onApply,
}) => {
  // const isMobile = useIsMobile(768);
  return (
    <div className="w-full lg:h-[60svh] h-[40vh] relative">
      {/* Mobile background with gradient */}
      {currentCity && (
        <div>
          <div
            className="absolute inset-0 bg-cover -z-30 transition-all duration-700 block lg:hidden"
            style={{
              backgroundImage: `
                linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                url(${currentCity.image_url})`,
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
          {/* Desktop background with gradient */}
          <div
            className="absolute bg-cover inset-0 -z-10 transition-all duration-700 hidden lg:block"
            style={{
              backgroundImage: `
                                linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                                linear-gradient(0.06deg, rgba(255, 255, 255, 0) 61.39%, #FFFFFF 98.6%),
                                url(${currentCity.image_url})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          />
          <div className="hidden lg:flex">
            <Select
              countryId={countryId}
              cityId={cityId}
              onPickupSelect={onPickupSelect}
              onDropoffSelect={onDropoffSelect}
              onPickupDateSelect={onPickupDateSelect}
              onDropoffDateSelect={onDropoffDateSelect}
              onApply={onApply} // Pass the onApply callback
            />
          </div>
          <div className="lg:hidden">
            <SelectMobile
              countryId={countryId}
              cityId={cityId}
              onPickupSelect={onPickupSelect}
              onDropoffSelect={onDropoffSelect}
              onPickupDateSelect={onPickupDateSelect}
              onDropoffDateSelect={onDropoffDateSelect}
              onApply={onApply} // Pass the onApply callback
            />
          </div>
          {/* Pass callbacks to Select */}
          {/* {isMobile?  <SelectMobile 
            countryId={countryId} 
            cityId={cityId} 
            onPickupSelect={onPickupSelect} 
            onDropoffSelect={onDropoffSelect} 
            onPickupDateSelect={onPickupDateSelect} 
            onDropoffDateSelect={onDropoffDateSelect}
            onApply={onApply} // Pass the onApply callback
       
          />:  <Select 
          countryId={countryId} 
          cityId={cityId} 
          onPickupSelect={onPickupSelect} 
          onDropoffSelect={onDropoffSelect} 
          onPickupDateSelect={onPickupDateSelect} 
          onDropoffDateSelect={onDropoffDateSelect}
          onApply={onApply} // Pass the onApply callback
     
        />} */}
          <div className="flex flex-col justify-center items-center lg:items-start md:items-start lg:pt-[10rem] pt-[5rem] px-[1rem] md:px-[4rem] lg:px-[6rem]">
            <div className="about-us pt-2">
              <span
                data-title={currentCity?.name}
                className="font-[700] lg:text-[5rem] md:text-[5rem] text-[2.5rem] text-transparent text-wrap relative tracking-[0.4rem]"
              >
                {currentCity?.name}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CountryCarImageCover;
