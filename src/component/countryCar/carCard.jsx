// import { useState } from "react";
// import Popup from "./carDetails/carDetails";
// import { useTranslation } from "react-i18next";
// import useSubmitData from "../../hooks/useSubmitData";

// // Simple Loader component
// const Loader = () => (
//   <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
//     <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-white"></div>
//   </div>
// );

// const CarCard = ({
//   cityCar,
//   cityCarLoading,
//   selectedPickupPlaceName,
//   selectedDropOffPlaceName,
//   pickupDate,
//   dropoffDate,
//   pickupPlaceId,
//   dropoffPlaceId,
//   currentPage,
//   setCurrentPage, // Function to update the current page
// }) => {
//   // Print parameters to console
//   console.log("Parameters received in CarCard:", {
//     cityCar,
//     cityCarLoading,
//     selectedPickupPlaceName,
//     selectedDropOffPlaceName,
//     pickupDate,
//     dropoffDate,
//     pickupPlaceId,
//     dropoffPlaceId,
//     currentPage,
//   });
//   const [showPopup, setShowPopup] = useState(false);
//   const [selectedCar, setSelectedCar] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [duration, setDuration] = useState(null); // State to hold the duration
//   const [totalCost, setTotalCost] = useState(null); // State to hold the total cost
//   const [ownerPercentage, setOwnerPercentage] = useState(null);
//   const [webPercentage, setWebPercentage] = useState(null);
//   const [bookingData, setBookingData] = useState({});
//   const [selectedInsuranceId, setSelectedInsuranceId] = useState(null);
//   const [selectedInsuranceType, setSelectedInsuranceType] = useState(null);
//   const [additionalServices, setAdditionalServices] = useState([]); // State for additional services

//   const { t } = useTranslation();
//   const [handleSubmit, success, isErr, err, sendStat] = useSubmitData();
//     const handleInsuranceSelect = (insuranceId) => {
//     const insurance = selectedCar.insurance.find(
//       (ins) => ins.id === insuranceId
//     );
//     setSelectedInsuranceId(insuranceId); // Update state with selected insurance ID
//     setSelectedInsuranceType(insurance); // Set the selected insurance type
//   };
//     const handleServicesChange = (services) => {
//     setAdditionalServices(services); // Update additional services state
//     // handleCostSubmit();
//   };

//   const handleCostSubmit = async () => {
//     // Check if selectedCar and its insurance are available
//     // if (
//     //   !selectedCar ||
//     //   !selectedCar.insurance ||
//     //   selectedCar.insurance.length === 0
//     // ) {
//     //   console.error("No insurance available for the selected car.");
//     //   return; // Exit if there's no insurance data
//     // }

//     // Assuming you want to use the first insurance option
//     // const selectedInsuranceId = selectedCar.insurance[0].id;
//     const payload = {
//       pickup_date: pickupDate, // Include pickupDate
//       dropoff_date: dropoffDate, // Include dropoffDate
//       car_id: selectedCar.id,
//       additional_services: additionalServices
//       .filter((service) => service.isChecked) // Only include checked services
//       .map((service) => {
//         const serviceObject = { id: service.id };
//         if (service.quantity > 0) {
//           serviceObject.quantity = service.quantity; // Include quantity if greater than 0
//         }
//         return serviceObject;
//       }),
//       insurance_id: selectedInsuranceId || selectedCar.insurance[0].id,
//     };
//     console.log("payload", payload);

//     const response = await handleSubmit("calculate-costs", payload);
//     if (response) {
//       setDuration(response.duration); // Store the duration from the response
//       setTotalCost(response.total_cost); // Store the total cost from the response
//       setOwnerPercentage(response.site_owner_percentage);
//       setWebPercentage(response.car_owner_percentage);
//     }
//   };
//   const handleCardClick = async (carData) => {
//     setLoading(true);
//     setSelectedCar(carData);

//     try {
//       // Wait for handleCostSubmit to complete
//       await handleCostSubmit();

//       // Now that we have the cost data, we can show the popup
//       setLoading(false);
//       setShowPopup(true);
//     } catch (error) {
//       console.error("Error calculating cost:", error);
//       setLoading(false); // Ensure loading is stopped even if there's an error
//     }
//   };

//   if (cityCarLoading) {
//     return <Loader />;
//   }
//   // booking with insurance_id

//   const handlePolicyClick = () => {
//     setShowPolicy(!showPolicy); // Toggle visibility of the policy
//   };
//   return (
//     <div className="container mx-auto">
//       <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 gap-6 mt-[2rem]">
//         {cityCar?.data?.map((datacard) => (
//           <div
//             key={datacard.id}
//             onClick={() => handleCardClick(datacard)}
//             style={{ boxShadow: "0px 0px 8px rgba(0,0,0,0.25)" }}
//             className="relative  group p-4 cursor-pointer bg-white rounded-lg flex-1 max-w-full lg:h-[20rem] hover:bg-[#003A70] transition-all duration-[0.5s] ease-linear"
//           >
//             <div className="lg:w-[15rem] lg:h-[10rem]">
//               <img
//                 className="bg-cover"
//                 src={datacard.images?.[0]?.image_url || car}
//               />
//             </div>
//             <h1 className="group-hover:text-white transition-colors duration-1000 ease-in-out font-[700] text-primary text-[1.2rem] leading-[1.8rem]">
//               {datacard?.brand?.name}
//             </h1>
//             <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-[#666666] text-[1rem] leading-[1.5rem]">
//               {datacard?.model?.name}
//             </p>
//             <button className="w-[6rem] h-[2rem] text-[#B58B00] bg-[#FFDC68] rounded-lg border border-[#B58B00] mt-[0.4rem]">
//               {datacard.deposit ? `${datacard.deposit}` : "No Deposit"}
//             </button>
//             <div className="flex justify-between mt-[0.4rem]">
//               <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-[#000000] text-[1rem] leading-[1.8rem] font-[700]">
//                 price per day
//               </p>
//               <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-primary font-[400] text-[1rem] leading-[1.5rem]">
//               {datacard.price_per_day} {datacard.currencies} {/* Display currency here */}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Pagination */}
//       <nav aria-label="Page navigation example" className="mt-4">
//         <ul className="flex items-center justify-center space-x-2">
//           {/* Previous Button */}
//           <li>
//             <button
//               onClick={(e) => {
//                 e.preventDefault();
//                 if (currentPage > 1) {
//                   setCurrentPage(currentPage - 1); // Go to previous page
//                 }
//               }}
//               disabled={currentPage === 1} // Disable if on the first page
//               className={`flex items-center justify-center px-3 h-8 leading-tight ${
//                 currentPage === 1
//                   ? "text-gray-400 cursor-not-allowed"
//                   : "text-gray-500 hover:bg-gray-100"
//               } rounded-lg`}
//             >
//               &lt; {t("Previous")}
//             </button>
//           </li>

//           {/* Page Numbers */}
//           {Array.from({ length: cityCar?.pagination?.last_page }, (_, index) => (
//             <li key={index}>
//               <a
//                 href="#"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   if (currentPage !== index + 1) {
//                     setCurrentPage(index + 1); // Set current page to clicked page
//                   }
//                 }}
//                 className={`flex items-center justify-center px-3 h-8 leading-tight ${
//                   currentPage === index + 1
//                     ? "text-blue-600 border border-blue-300 bg-blue-50"
//                     : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700"
//                 } rounded-lg`}
//               >
//                 {index + 1}
//               </a>
//             </li>
//           ))}

//           {/* Next Button */}
//           <li>
//             <button
//               onClick={(e) => {
//                 e.preventDefault();
//                 if (currentPage < cityCar?.pagination?.last_page) {
//                   setCurrentPage(currentPage + 1); // Go to next page
//                 }
//               }}
//               disabled={currentPage === cityCar?.pagination?.last_page} // Disable if on the last page
//               className={`flex items-center justify-center px-3 h-8 leading-tight ${
//                 currentPage === cityCar?.pagination?.last_page
//                   ? "text-gray-400 cursor-not-allowed"
//                   : "text-gray-500 hover:bg-gray-100"
//               } rounded-lg`}
//             >
//               {t("Next")} &gt;
//             </button>
//           </li>
//         </ul>
//       </nav>

//       {loading && <Loader />}
//       {showPopup && (
//         <Popup
//           dropoffDate={dropoffDate}
//           pickupDate={pickupDate}
//           selectedPickupPlaceName={selectedPickupPlaceName}
//           selectedDropOffPlaceName={selectedDropOffPlaceName}
//           selectedCar={selectedCar}
//           onClose={() => setShowPopup(false)}
//           pickupPlaceId={pickupPlaceId}
//           dropoffPlaceId={dropoffPlaceId}
//           duration={duration}
//           totalCost={totalCost}
//           ownerPercentage={ownerPercentage}
//           webPercentage={webPercentage}
//           onCostSubmit={handleCostSubmit}
//           selectedInsuranceId={selectedInsuranceId}
//           selectedInsuranceType={selectedInsuranceType}
//           additionalServices={additionalServices}
//           onInsuranceSelect={handleInsuranceSelect} // Pass the function here
//           onServicesChange={handleServicesChange}
//         />
//       )}
//     </div>
//   );
// };

// export default CarCard;
// import { useState, useEffect } from "react";
// import Popup from "./carDetails/carDetails";
// import { useTranslation } from "react-i18next";
// import useSubmitData from "../../hooks/useSubmitData";

// // Simple Loader component
// const Loader = () => (
//   <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
//     <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-white"></div>
//   </div>
// );

// const CarCard = ({
//   cityCar,
//   cityCarLoading,
//   selectedPickupPlaceName,
//   selectedDropOffPlaceName,
//   pickupDate,
//   dropoffDate,
//   pickupPlaceId,
//   dropoffPlaceId,
//   currentPage,
//   setCurrentPage,
// }) => {
//   const [showPopup, setShowPopup] = useState(false);
//   const [selectedCar, setSelectedCar] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [duration, setDuration] = useState(null);
//   const [totalCost, setTotalCost] = useState(null);
//   const [ownerPercentage, setOwnerPercentage] = useState(null);
//   const [webPercentage, setWebPercentage] = useState(null);
//   const [bookingData, setBookingData] = useState({});
//   const [selectedInsuranceId, setSelectedInsuranceId] = useState(null);
//   const [selectedInsuranceType, setSelectedInsuranceType] = useState(null);
//   const [additionalServices, setAdditionalServices] = useState([]);

//   // New state to store costs for all cars
//   const [carCosts, setCarCosts] = useState({}); // { carId: { duration, totalCost, ownerPercentage, webPercentage } }

//   const { t } = useTranslation();
//   const [handleSubmit, success, isErr, err, sendStat] = useSubmitData();

//   // Automatically calculate cost for all cars when component mounts or cityCar changes
//   useEffect(() => {
//     if (cityCar?.data?.length > 0) {
//       // Loop through all cars and calculate costs
//       cityCar.data.forEach((car) => {
//         handleCostSubmit(car);
//       });
//     }
//   }, [cityCar]); // Dependency: cityCar

//   const handleInsuranceSelect = (insuranceId) => {
//     const insurance = selectedCar.insurance.find(
//       (ins) => ins.id === insuranceId
//     );
//     setSelectedInsuranceId(insuranceId);
//     setSelectedInsuranceType(insurance);
//   };

//   const handleServicesChange = (services) => {
//     setAdditionalServices(services);
//   };

//   const handleCostSubmit = async (carData) => {
//     if (!carData || !carData.insurance || carData.insurance.length === 0) {
//       console.error("No insurance available for the selected car.");
//       return;
//     }

//     const payload = {
//       pickup_date: pickupDate,
//       dropoff_date: dropoffDate,
//       car_id: carData.id,
//       additional_services: additionalServices
//         .filter((service) => service.isChecked)
//         .map((service) => {
//           const serviceObject = { id: service.id };
//           if (service.quantity > 0) {
//             serviceObject.quantity = service.quantity;
//           }
//           return serviceObject;
//         }),
//       // insurance_id: selectedInsuranceId || carData.insurance[0].id,
//     };

//     console.log("payload", payload);

//     const response = await handleSubmit("calculate-costs", payload);
//     if (response) {
//       // Store the cost data for this car in the carCosts state
//       setCarCosts((prevCosts) => ({
//         ...prevCosts,
//         [carData.id]: {
//           duration: response.duration,
//           totalCost: response.total_cost_WithOut_insurance,
//           ownerPercentage: response.site_owner_percentage,
//           webPercentage: response.car_owner_percentage,
//         },
//       }));
//     }
//   };

//   const handleCardClick = async (carData) => {
//     setLoading(true);
//     setSelectedCar(carData);

//     // Use the pre-calculated cost data from carCosts
//     const costData = carCosts[carData.id];
//     if (costData) {
//       setDuration(costData.duration);
//       setTotalCost(costData.totalCost);
//       setOwnerPercentage(costData.ownerPercentage);
//       setWebPercentage(costData.webPercentage);
//     }

//     setLoading(false);
//     setShowPopup(true);
//   };

//   if (cityCarLoading) {
//     return <Loader />;
//   }
//   const getCurrencySymbol = (currency) => {
//     switch (currency) {
//       case "USD":
//         return "$"; // US Dollar
//       case "AED":
//         return "AED"; // UAE Dirham
//       default:
//         return currency; // Fallback to currency code if not recognized
//     }
//   };
//   const SmallLoader = () => (
//     <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-[#B58B00]"></div>
//   );
//    // Add this helper function to format numbers with 2 decimal places
//    const formatPrice = (price) => {
//     if (typeof price !== 'number') return price;
//     return price.toFixed(2);
//   };

//   return (
//     <div className="container mx-auto">
//       <div className="grid lg:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-6 mt-[2rem]">
//         {cityCar?.data?.map((datacard) => {
//           // Get the total_cost for this car from carCosts
//           const carCostData = carCosts[datacard.id];
//           const totalCostForCar = carCostData?.totalCost;

//           return (
//             <div
//               key={datacard.id}
//               onClick={() => handleCardClick(datacard)}
//               style={{ boxShadow: "0px 0px 8px rgba(0,0,0,0.25)" }}
//               className="relative group lg:pt-4 md:pt-0 pt-2 px-4 cursor-pointer bg-white rounded-lg flex-1 max-w-full flex justify-center h-[20rem] hover:bg-[#003A70] transition-all duration-[0.5s] ease-linear"
//             >
//               <div className="lg:w-[15rem] lg:h-[8rem] w-full h-[11rem] CAR">
//                 <img
//                   className="object-cover w-full h-full"
//                   src={datacard.images?.[0]?.image_url || car}
//                 />
//               </div>
//   <div className="absolute bottom-5 left-4 right-4">
//   <h1 className="group-hover:text-white transition-colors duration-1000 ease-in-out font-[700] text-primary text-[1.2rem] leading-[1.8rem]">
//                 {datacard?.brand?.name}
//               </h1>
//               <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-[#666666] text-[1rem] leading-[1.5rem]">
//                 {datacard?.model?.name}
//               </p>
//               {/* Updated Button to Display Total Cost */}
//               <div className="flex justify-between mt-[0.4rem]">
//                 <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-[#000000] text-[1rem] leading-[1.8rem] font-[700]">
//                   {t("price per day")}
//                 </p>
//               <button className="w-[6rem] h-[2rem] text-[#B58B00] bg-[#FFDC68] rounded-lg border border-[#B58B00]">
//               <p className="font-[700] text-[1rem] leading-[1.5rem]">
//                   {datacard.price_per_day}{" "}
//                   {getCurrencySymbol(datacard.currencies)}
//                 </p>
//               </button>
//               </div>
//               <div className="flex items-center justify-between">
//                 <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-[#000000] text-[1rem] leading-[1.8rem] font-[400]">
//                   {t('Total Price')}
//                 </p>
//                 <button className="mt-[0.4rem] w-[6rem] h-[2rem] bg-transparent">
//                   {totalCostForCar
//                     ?`${formatPrice(totalCostForCar)} ${getCurrencySymbol(datacard.currencies)}`
//                     :  <div className="flex justify-center items-center w-full h-full">
//                     <SmallLoader />
//                   </div>}
//                 </button>
//   </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Pagination */}
//       <nav aria-label="Page navigation example" className="mt-4">
//         <ul className="flex items-center justify-center space-x-2">
//           <li>
//             <button
//               onClick={(e) => {
//                 e.preventDefault();
//                 if (currentPage > 1) {
//                   setCurrentPage(currentPage - 1);
//                 }
//               }}
//               disabled={currentPage === 1}
//               className={`flex items-center justify-center px-3 h-8 leading-tight ${
//                 currentPage === 1
//                   ? "text-gray-400 cursor-not-allowed"
//                   : "text-gray-500 hover:bg-gray-100"
//               } rounded-lg`}
//             >
//               &lt; {t("Previous")}
//             </button>
//           </li>

//           {Array.from(
//             { length: cityCar?.pagination?.last_page },
//             (_, index) => (
//               <li key={index}>
//                 <a
//                   href="#"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     if (currentPage !== index + 1) {
//                       setCurrentPage(index + 1);
//                     }
//                   }}
//                   className={`flex items-center justify-center px-3 h-8 leading-tight ${
//                     currentPage === index + 1
//                       ? "text-blue-600 border border-blue-300 bg-blue-50"
//                       : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700"
//                   } rounded-lg`}
//                 >
//                   {index + 1}
//                 </a>
//               </li>
//             )
//           )}

//           <li>
//             <button
//               onClick={(e) => {
//                 e.preventDefault();
//                 if (currentPage < cityCar?.pagination?.last_page) {
//                   setCurrentPage(currentPage + 1);
//                 }
//               }}
//               disabled={currentPage === cityCar?.pagination?.last_page}
//               className={`flex items-center justify-center px-3 h-8 leading-tight ${
//                 currentPage === cityCar?.pagination?.last_page
//                   ? "text-gray-400 cursor-not-allowed"
//                   : "text-gray-500 hover:bg-gray-100"
//               } rounded-lg`}
//             >
//               {t("Next")} &gt;
//             </button>
//           </li>
//         </ul>
//       </nav>

//       {loading && <Loader />}
//       {showPopup && (
//         <Popup
//           dropoffDate={dropoffDate}
//           pickupDate={pickupDate}
//           selectedPickupPlaceName={selectedPickupPlaceName}
//           selectedDropOffPlaceName={selectedDropOffPlaceName}
//           selectedCar={selectedCar}
//           onClose={() => setShowPopup(false)}
//           pickupPlaceId={pickupPlaceId}
//           dropoffPlaceId={dropoffPlaceId}
//           duration={duration}
//           totalCost={totalCost}
//           ownerPercentage={ownerPercentage}
//           webPercentage={webPercentage}
//           onCostSubmit={handleCostSubmit}
//           selectedInsuranceId={selectedInsuranceId}
//           selectedInsuranceType={selectedInsuranceType}
//           additionalServices={additionalServices}
//           onInsuranceSelect={handleInsuranceSelect}
//           onServicesChange={handleServicesChange}
//         />
//       )}
//     </div>
//   );
// };

// export default CarCard;
import { useState, useEffect } from "react";
import Popup from "./carDetails/carDetails";
import { useTranslation } from "react-i18next";
import useSubmitData from "../../hooks/useSubmitData";
import noCars from "../../assets/images/no cars.svg";
import i18next from "i18next";
import { SiOpslevel } from "react-icons/si";
import ErrorMessage from "../errorMessage";
const Loader = () => (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
    <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-white"></div>
  </div>
);

const CarCard = ({
  cityCar,
  cityCarLoading,
  selectedPickupPlaceName,
  selectedDropOffPlaceName,
  pickupDate,
  dropoffDate,
  pickupPlaceId,
  dropoffPlaceId,
  currentPage,
  setCurrentPage,
  error,
}) => {
  console.log("CarCard", cityCar);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const [showPopup, setShowPopup] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState(null);
  const [totalCost, setTotalCost] = useState(null);
  const [ownerPercentage, setOwnerPercentage] = useState(null);
  const [webPercentage, setWebPercentage] = useState(null);
  const [selectedInsuranceId, setSelectedInsuranceId] = useState(null);
  const [selectedInsuranceType, setSelectedInsuranceType] = useState(null);
  const [additionalServices, setAdditionalServices] = useState([]);
  const [carCosts, setCarCosts] = useState({});

  const { t } = useTranslation();
  const [handleSubmit] = useSubmitData();

  useEffect(() => {
    if (cityCar?.data?.length > 0) {
      cityCar.data.forEach((car) => {
        handleCostSubmit(car);
      });
    }
  }, [cityCar]);

  const handleInsuranceSelect = (insuranceId) => {
    const insurance = selectedCar.insurance.find(
      (ins) => ins.id === insuranceId
    );
    setSelectedInsuranceId(insuranceId);
    setSelectedInsuranceType(insurance);
  };

  const handleServicesChange = (services) => {
    setAdditionalServices(services);
  };

  const handleCostSubmit = async (carData) => {
    if (!carData || !carData.insurance || carData.insurance.length === 0)
      return;

    const payload = {
      pickup_date: pickupDate,
      dropoff_date: dropoffDate,
      car_id: carData.id,
      additional_services: additionalServices
        .filter((s) => s.isChecked)
        .map((s) => ({
          id: s.id,
          ...(s.quantity > 0 && { quantity: s.quantity }),
        })),
    };

    const response = await handleSubmit("calculate-costs", payload);
    if (response) {
      setCarCosts((prev) => ({
        ...prev,
        [carData.id]: {
          duration: response.duration,
          totalCost: response.total_cost_WithOut_insurance,
          ownerPercentage: response.site_owner_percentage,
          webPercentage: response.car_owner_percentage,
        },
      }));
    }
  };

  const handleCardClick = async (carData) => {
    setLoading(true);
    setSelectedCar(carData);
    const costData = carCosts[carData.id];
    if (costData) {
      setDuration(costData.duration);
      setTotalCost(costData.totalCost);
      setOwnerPercentage(costData.ownerPercentage);
      setWebPercentage(costData.webPercentage);
    }
    setLoading(false);
    setShowPopup(true);
  };

  const getCurrencySymbol = (currency) => {
    switch (currency) {
      case "USD":
        return "$";
      case "AED":
        return "AED";
      default:
        return currency;
    }
  };

  const formatPrice = (price) =>
    typeof price === "number" ? price.toFixed(2) : price;

  const SmallLoader = () => (
    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-[#B58B00]"></div>
  );

  if (cityCarLoading) return <Loader />;

  // Check for network errors including ERR_NAME_NOT_RESOLVED
  const hasNetworkError =
    !isOnline ||
    error?.includes("ERR_NAME_NOT_RESOLVED") ||
    error?.includes("Network Error") ||
    error?.includes("Failed to fetch");

  if (hasNetworkError) {
    return <ErrorMessage />;
  }
  return (
    <div className="container mx-auto">
      {(!cityCar?.data || cityCar.data.length === 0) && (
        <div className="text-center text-lg text-red-600 font-bold lg:mt-16 mt-28 md:mt-48">
          <img className="w-full h-[22rem]" src={noCars} />
          <p className="mt-[-1rem]">{t("No cars found")}</p>
        </div>
      )}
      <div className="grid lg:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-6 lg:mt-[2rem] mt-[1rem]">
        {cityCar?.data?.map((datacard) => {
          const carCostData = carCosts[datacard.id];
          const totalCostForCar = carCostData?.totalCost;
          return (
            <div
              key={datacard.id}
              onClick={() => handleCardClick(datacard)}
              style={{ boxShadow: "0px 0px 8px rgba(0,0,0,0.25)" }}
              className="relative group lg:pt-4 md:pt-4 pt-4 px-4 cursor-pointer bg-white rounded-lg flex-1 max-w-full flex justify-center max-h-full h-[22rem] hover:bg-[#003A70] transition-all duration-[0.5s] ease-linear"
            >
              <div className="lg:w-full lg:h-[10rem] w-full h-[12rem]">
                <img
                  className="w-full h-full"
                  src={datacard.images?.[0]?.image_url || car}
                />
              </div>
              <div className="absolute bottom-5 left-4 right-4">
                <div className="flex lg:flex-col lg:items-start items-center justify-between ">
                  <div className="flex">
                    {i18next.language === "ar" ? (
                      <>
                        <p className="group-hover:text-white font-[700] text-primary text-[0.9rem] leading-[1.8rem]">
                          {datacard?.year_of_manufacture}
                        </p>
                        <span className="text-[#333333] mx-1">-</span>
                        <h1 className="group-hover:text-white font-[700] text-primary text-[1rem] leading-[1.8rem]">
                          {datacard?.brand?.name}
                        </h1>
                      </>
                    ) : (
                      <>
                        <h1 className="group-hover:text-white font-[700] text-primary text-[1.2rem] leading-[1.8rem]">
                          {datacard?.brand?.name}
                        </h1>
                        <span className="text-[#333333] mx-1">-</span>
                        <p className="group-hover:text-white font-[700] text-primary text-[1.2rem] leading-[1.8rem]">
                          {datacard?.year_of_manufacture}
                        </p>
                      </>
                    )}
                  </div>
                  <div>
                    <p className="group-hover:text-white text-[#666666] text-[0.9rem] text-nowrap">
                      {datacard?.model?.name}
                    </p>
                  </div>
                </div>
                <div className="flex justify-between mt-2">
                  <p className="group-hover:text-white font-[700] text-[#000] text-[1rem]">
                    {t("price per day")}
                  </p>
                  <button className="w-[6rem] h-[2rem] text-[#B58B00] bg-[#FFDC68] rounded-lg border border-[#B58B00]">
                    <p className="font-[700] text-[1rem]">
                      {datacard.price_per_day}{" "}
                      {getCurrencySymbol(datacard.currencies)}
                    </p>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <p className="group-hover:text-white text-[#000] text-[1rem]">
                    {t("Total Price")}
                  </p>
                  <button className="mt-[0.4rem] w-[6rem] h-[2rem] bg-transparent">
                    {totalCostForCar ? (
                      `${formatPrice(totalCostForCar)} ${getCurrencySymbol(
                        datacard.currencies
                      )}`
                    ) : (
                      <div className="flex justify-center items-center w-full h-full">
                        <SmallLoader />
                      </div>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Pagination */}
      {cityCar?.data?.length > 0 && (
        <nav aria-label="Page navigation example" className="mt-4">
          <ul className="flex items-center justify-center space-x-2">
            <li>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) {
                    setCurrentPage(currentPage - 1);
                    // Use setTimeout to ensure scroll happens after state update
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }, 100);
                  }
                }}
                disabled={currentPage === 1}
                className={`px-3 h-8 rounded-lg ${
                  currentPage === 1
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                &lt; {t("Previous")}
              </button>
            </li>
            {Array.from(
              { length: cityCar?.pagination?.last_page || 1 },
              (_, index) => (
                <li key={index}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentPage(index + 1);
                    }}
                    className={`px-3 h-8 rounded-lg ${
                      currentPage === index + 1
                        ? "text-blue-600 border border-blue-300 bg-blue-50"
                        : "text-gray-500 border border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    {index + 1}
                  </a>
                </li>
              )
            )}

            <li>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < cityCar?.pagination?.last_page) {
                    setCurrentPage(currentPage + 1);
                    // Use setTimeout to ensure scroll happens after state update
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }, 100);
                  }
                }}
                disabled={currentPage === cityCar?.pagination?.last_page}
                className={`px-3 h-8 rounded-lg ${
                  currentPage === cityCar?.pagination?.last_page
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {t("Next")} &gt;
              </button>
            </li>
          </ul>
        </nav>
      )}
      {loading && <Loader />}
      {showPopup && (
        <Popup
          dropoffDate={dropoffDate}
          pickupDate={pickupDate}
          selectedPickupPlaceName={selectedPickupPlaceName}
          selectedDropOffPlaceName={selectedDropOffPlaceName}
          selectedCar={selectedCar}
          onClose={() => setShowPopup(false)}
          pickupPlaceId={pickupPlaceId}
          dropoffPlaceId={dropoffPlaceId}
          duration={duration}
          totalCost={totalCost}
          ownerPercentage={ownerPercentage}
          webPercentage={webPercentage}
          onCostSubmit={handleCostSubmit}
          selectedInsuranceId={selectedInsuranceId}
          selectedInsuranceType={selectedInsuranceType}
          additionalServices={additionalServices}
          onInsuranceSelect={handleInsuranceSelect}
          onServicesChange={handleServicesChange}
        />
      )}
    </div>
  );
};

export default CarCard;
