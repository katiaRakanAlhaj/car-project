import React from "react";
import RestaurantSlider from "./restaurantSlider";
import RestaurantDescription from "./restaurantDesription";
import RestaurantLocation from "./restaurantLocation";
import Loader from "../../../component/loader/loader";

import { IoClose } from "react-icons/io5";

const RestaurantDetails = ({ restaurant, onClose, isLoading }) => {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50">
        <Loader />
      </div>
    );
  }
const handleClose = () => {
    onClose();
  };
  return (
    <div
      className="fixed inset-0 flex top-[-2rem] justify-center bg-black bg-opacity-75 z-50"
      onClick={handleOverlayClick}
    >
      <div className="rounded-lg w-[100%] lg:w-[70%] md:w-[80%] h-[100%] lg:overflow-y-hidden overflow-x-hidden overflow-y-auto">
        <RestaurantSlider images={restaurant.images} />

        <div className="mt-[2rem]">
          {/* For small screens (mobile), stack vertically and enable scroll */}
          <div className="block md:grid lg:grid-cols-2 md:grid-cols-2 gap-y-4 gap-x-2">
            <div className="mb-4 md:mb-0">
              <RestaurantDescription restaurant={restaurant} />
            </div>
            <div>
              <RestaurantLocation restaurant={restaurant} />
            </div>
          </div>
        </div>
      </div>
      <div onClick={handleClose} className="fixed top-4 right-2  bg-[#e5e7eb] w-[1.5rem] h-[1.5rem] rounded-full flex items-center justify-center lg:hidden md:hidden block">
        <icon className="text-[1rem]">
          <IoClose />
        </icon>
      </div>
    </div>
  );
};

export default RestaurantDetails;
