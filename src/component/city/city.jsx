import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from "react-router-dom";
import useFetchData from "../../hooks/useFetchData";
import PlaceInCountry from '../Tourism/placesInCountry';
import CoverImage from './coverImage';
import CityGrid from './cityGrid';
import Loader from "../../component/loader/loader";
import useLoaderScroll from '../../hooks/useLoaderScroll';
import { SiOpslevel } from 'react-icons/si';
import ErrorMessage from '../errorMessage';
const City = () => {
  const { countryId, cityId,pickupPlaceId,dropoffPlceId } = useParams();
  const location = useLocation();
  const { data: countryData , isLoading:countryDataLoading , error:countryDataError} = useFetchData("countries");
  const { data: cityData ,isLoading:cityDataLoading , error:cityDataError} = useFetchData(`countries/${countryId}/cities?key=tourism`);
  const searchParams = new URLSearchParams(location.search);
  const key = searchParams.get('key');
  const currentCountry = countryData?.data?.find(country => country.id === parseInt(countryId));
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  useEffect(() => {
    if (location.pathname === '/destinationCategories') {
      setIsPopupOpen(true);
    }
  }, [location.pathname]);

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedCity(null);
  };
  const handleCityClick = (city) => {
    if (key === 'tourism') {
      setSelectedCity(city);
      setIsPopupOpen(true);
    } else {
      window.location.href = `/cars/filter/${countryId}/${city.id}`;
    }
  };
  const combinedLoading = countryDataLoading || cityDataLoading;
  useLoaderScroll(combinedLoading);
  if(combinedLoading) 
    return(
  <Loader/>
    )
    const hasError = countryDataError || cityDataError;
    
      if (hasError) {
        return (
       <ErrorMessage/>
        );
      }
    
  return (
    <>
      <CoverImage currentCountry={currentCountry} />
      <CityGrid keyParam={key} cityData={cityData} handleCityClick={handleCityClick} />
      {isPopupOpen && selectedCity && (
        <PlaceInCountry 
          cityId={selectedCity.id}
          countryId={countryId}
          city={selectedCity}
          isOpen={isPopupOpen} 
          onClose={handleClosePopup} 
          country={currentCountry} 
        />
      )}
    </>
  );
};

export default City;