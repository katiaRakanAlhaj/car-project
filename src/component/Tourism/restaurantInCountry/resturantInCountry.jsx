import React, { useState } from "react";
import RestaurantDetails from "../restaurantDetails/restaurantDetails";
import HHelemt from "../../../component/helmet/helmet";
import useFetchData from "../../../hooks/useFetchData";
import { useParams } from "react-router-dom";
import Loader from "../../../component/loader/loader";
import useLoaderScroll from "../../../hooks/useLoaderScroll";
import CityHeader from "./cityHeard";
import DestinationGrid from "./destinationGrid";
import { SiOpslevel } from "react-icons/si";
const RestaurantInCountry = () => {
  const { countryId, cityId, destinationCategoryId } = useParams();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [isPopupLoading, setIsPopupLoading] = useState(false);
  const { data: destinationData, isLoading: destinationDataLoading ,error:error} = useFetchData(
    `destinations?country_id=${countryId}&city_id=${cityId}&destination_category_id=${destinationCategoryId}`
  );
  const { data: cityData, isLoading: cityDataLoading , error:cityDataError } = useFetchData(`countries/${countryId}/cities?key=tourism`);
  const currentCity = cityData?.data?.find(city => city.id === parseInt(cityId));

  const openPopup = async (restaurant) => {
    setIsPopupLoading(true);
    setIsOpen(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSelectedRestaurant(restaurant);
    setIsPopupLoading(false);
  };

  const closePopup = () => {
    setIsOpen(false);
    setSelectedRestaurant(null);
  };

  const combinedLoading = destinationDataLoading || cityDataLoading;

  useLoaderScroll(combinedLoading);
  if (combinedLoading) return <Loader />;
// const hasError = destinationDataError || cityDataError;
//  const handleRetry = () => {
//     window.location.reload();
//   };
//   if (hasError) {
//     return (
//       <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center text-center">
//         <div>
//             <p className="text-2xl font-bold text-[#333333]">
//             <icon className="flex justify-center text-4xl mb-[1rem] text-primary">
//               <SiOpslevel />
//             </icon>
//             Oops
//             <br />
//             The page you're looking for has some errors. Please try again
//             <br/>
//             <button 
//               onClick={handleRetry}
//               className="w-[5em] h-[3rem] bg-primary mt-[1rem] text-white rounded-lg hover:bg-blue-700 transition-colors"
//             >
//               Try again
//             </button>
//           </p>
//         </div>
//       </div>
//     );
//   }

  return (
    <>
      <HHelemt />
      <CityHeader currentCity={currentCity} />
      <div className="mt-9 container mx-auto">
        <DestinationGrid error = {error} destinationData={destinationData} openPopup={openPopup} />
      </div>
      {isOpen && (
        <RestaurantDetails
          restaurant={selectedRestaurant}
          onClose={closePopup}
          isLoading={isPopupLoading}
        />
      )}
    </>
  );
};

export default RestaurantInCountry;