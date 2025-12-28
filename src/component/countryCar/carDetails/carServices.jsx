import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FaMinusCircle } from "react-icons/fa";
import { FaCirclePlus } from "react-icons/fa6";

const CarServices = ({ selectedCar, onServicesChange, onCostSubmit }) => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    if (selectedCar?.additional_services) {
      const initialServices = selectedCar.additional_services.map(
        (service) => ({
          ...service,
          quantity: service.quantity ?? 0,
          isChecked: false,
        })
      );
      setServices(initialServices);
    }
  }, [selectedCar]);

  const handleCheckboxChange = (id) => {
    setServices((prevServices) => {
      const updatedServices = prevServices.map((service) => {
        if (service.id === id) {
          const newCheckedState = !service.isChecked;

          // Toggle the checkbox state
          return {
            ...service,
            isChecked: newCheckedState,
            quantity: newCheckedState ? 1 : 0, // Set to 1 when checked, 0 when unchecked
          };
        }
        return service;
      });

      // Call the prop function to send updated services to the parent
      onServicesChange(updatedServices);

      // Check if all services are unchecked
      return updatedServices;
    });
  };

  const handleIncrement = (id) => {
    setServices((prevServices) => {
      const updatedServices = prevServices.map((service) => {
        if (service.id === id && service.quantity < 2) {
          const newQuantity = service.quantity + 1;

          // Limit quantity to a maximum of 2
          return { 
            ...service, 
            quantity: newQuantity,
            isChecked: newQuantity > 0 // Automatically check if quantity becomes > 0
          };        }
        return service;
      });

      // Call the prop function to send updated services to the parent
      onServicesChange(updatedServices);
      onCostSubmit();
      return updatedServices;
    });
  };
  const handleDecrement = (id) => {
    setServices((prevServices) => {
      const updatedServices = prevServices.map((service) => {
        if (service.id === id && service.quantity > 0) {
          const newQuantity = service.quantity - 1;
          return { 
            ...service, 
            quantity: newQuantity,
            isChecked: newQuantity > 0 // Automatically uncheck if quantity becomes 0
          };
        }
        return service;
      });

      // Call the prop function to send updated services to the parent
      onServicesChange(updatedServices);
      onCostSubmit();
      return updatedServices;
    });
  };
  const { t } = useTranslation("");
  return (
    <div className="h-[100%] lg:mb-8 w-[100%] backdrop-blur-[50px] bg-[#FFFFFF] lg:rounded-lg p-5 space-y-2">
      <h1 className="text-[1.5rem] leading-[2.5rem] text-primary font-[700]">
        {t("Additional services")}
      </h1>
      {services?.map((service) => (
        <div key={service.id} className="grid grid-cols-12 items-center my-2">
          <div className="col-span-1 flex items-center justify-center">
            <label className="flex items-center cursor-pointer relative">
              <input
                type="checkbox"
                checked={service.isChecked}
                onChange={() => handleCheckboxChange(service.id)}
                className="hidden"
                aria-label={`Select ${service.name}`} // Accessibility improvement
                // disabled={service.quantity === 0} // Disable checkbox if quantity is 0
              />
              <div
                className={`w-4 h-4 border border-green-600 rounded transition-all ${
                  service.isChecked ? "bg-green-600" : ""
                }`}
              >
                {service.isChecked && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-white"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
            </label>
          </div>
          <div className="col-span-9 flex items-center">
            <p className="text-[#333333] font-[400] text-[0.8rem] leading-[1.3rem]">
              {service.name}
            </p>
          </div>
          <div className="col-span-2 flex items-center justify-end">
            <div className="flex items-center gap-[0.3rem]">
              <span
                className="text-[1.3rem] text-[#666666] cursor-pointer"
                onClick={() => handleDecrement(service.id)}
              >
                <FaMinusCircle />
              </span>
              <p className="w-4 text-center">{service.quantity}</p>{" "}
              {/* Only show if quantity > 0 */}
              <span
                className="text-[1.3rem] text-[#666666] cursor-pointer"
                onClick={() => handleIncrement(service.id)}
              >
                <FaCirclePlus />
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CarServices;
