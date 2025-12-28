import React, { useState } from "react";
import Popup from "./carDetails/carDetails";
import { useTranslation } from "react-i18next";
import useSubmitData from "../../hooks/useSubmitData";
import CarServices from "./carDetails/carServices";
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
}) => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState(null);
  const [totalCost, setTotalCost] = useState(null);
  const [ownerPercentage, setOwnerPercentage] = useState(null);
  const [webPercentage, setWebPercentage] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);

  const { t } = useTranslation();
  const [handleSubmit, success, isErr, err, sendStat] = useSubmitData();

  const handleCardClick = async (carData) => {
    setLoading(true);
    setSelectedCar(carData);
    setShowPopup(true);
    setLoading(false);
  };

  const handleCostSubmit = async (updatedServices) => {
    try {
      // Filter services that are checked and have a quantity greater than 0
      const filteredServices = updatedServices
        .filter(service => service.isChecked && service.quantity > 0)
        .map(service => ({
          id: service.id,
          quantity: service.quantity,
        }));

      setSelectedServices(filteredServices);
      const payload = {
        car_id: selectedCar.id,
        services: filteredServices,
        pickup_date: pickupDate,
        dropoff_date: dropoffDate,
        pickup_place_id: pickupPlaceId,
        dropoff_place_id: dropoffPlaceId,
      };
      // Call the calculate-costs API with the selected services
      const response = await handleSubmit("calculate-costs",payload)
     
      if (response.success) {
        setTotalCost(response.data.total_cost);
        setDuration(response.data.duration);
        setOwnerPercentage(response.data.owner_percentage);
        setWebPercentage(response.data.web_percentage);
      }
    } catch (error) {
      console.error("Error calculating cost:", error);
    }
  };

  if (cityCarLoading) {
    return <Loader />;
  }

  return (
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 gap-6 mt-[2rem]">
        {cityCar?.data?.map((datacard) => (
          <div
            key={datacard.id}
            onClick={() => handleCardClick(datacard)}
            style={{ boxShadow: "0px 0px 8px rgba(0,0,0,0.25)" }}
            className="relative group p-4 cursor-pointer bg-white rounded-lg flex-1 max-w-full lg:h-[20rem] hover:bg-[#003A70] transition-all duration-[0.5s] ease-linear"
          >
            <div className="lg:w-[15rem] lg:h-[10rem]">
              <img
                className="bg-cover"
                src={datacard.images?.[0]?.image_url || car}
              />
            </div>
            <h1 className="group-hover:text-white transition-colors duration-1000 ease-in-out font-[700] text-primary text-[1.2rem] leading-[1.8rem]">
              {datacard?.brand?.name}
            </h1>
            <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-[#666666] text-[1rem] leading-[1.5rem]">
              {datacard?.model?.name}
            </p>
            <button className="w-[6rem] h-[2rem] text-[#B58B00] bg-[#FFDC68] rounded-lg border border-[#B58B00] mt-[0.4rem]">
              {datacard.deposit ? `${datacard.deposit}` : "No Deposit"}
            </button>
            <div className="flex justify-between mt-[0.4rem]">
              <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-[#000000] text-[1rem] leading-[1.8rem] font-[700]">
                price per day
              </p>
              <p className="group-hover:text-white transition-colors duration-1000 ease-in-out text-primary font-[400] text-[1rem] leading-[1.5rem]">
                {datacard.price_per_day} {datacard.currencies}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <nav aria-label="Page navigation example" className="mt-4">
        <ul className="flex items-center justify-center space-x-2">
          <li>
            <button
              onClick={(e) => {
                e.preventDefault();
                if (currentPage > 1) {
                  setCurrentPage(currentPage - 1);
                }
              }}
              disabled={currentPage === 1}
              className={`flex items-center justify-center px-3 h-8 leading-tight ${
                currentPage === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-gray-500 hover:bg-gray-100"
              } rounded-lg`}
            >
              &lt; {t("Previous")}
            </button>
          </li>

          {Array.from({ length: cityCar.pagination.last_page }, (_, index) => (
            <li key={index}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage !== index + 1) {
                    setCurrentPage(index + 1);
                  }
                }}
                className={`flex items-center justify-center px-3 h-8 leading-tight ${
                  currentPage === index + 1
                    ? "text-blue-600 border border-blue-300 bg-blue-50"
                    : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                } rounded-lg`}
              >
                {index + 1}
              </a>
            </li>
          ))}

          <li>
            <button
              onClick={(e) => {
                e.preventDefault();
                if (currentPage < cityCar.pagination.last_page) {
                  setCurrentPage(currentPage + 1);
                }
              }}
              disabled={currentPage === cityCar.pagination.last_page}
              className={`flex items-center justify-center px-3 h-8 leading-tight ${
                currentPage === cityCar.pagination.last_page
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-gray-500 hover:bg-gray-100"
              } rounded-lg`}
            >
              {t("Next")} &gt;
            </button>
          </li>
        </ul>
      </nav>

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
          selectedServices={selectedServices}
        >
        </Popup>
      )}
    </div>
  );
};

export default CarCard;