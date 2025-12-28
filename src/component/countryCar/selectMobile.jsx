import React, { useState, useRef, useEffect } from "react";
import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./select.style.css";
import CarFilter from "./carFilter/carFilter"; // Ensure this component exists
import gps from "../../assets/images/gps.png";
import filter from "../../assets/images/filter.png";
import "./calender.style.css";
import useFetchData from "../../hooks/useFetchData";
import calender from "../../assets/images/calendar.png";
import { useTranslation } from "react-i18next";
import i18next from "i18next";

const DropdownMenu = ({
  title,
  isOpen,
  options,
  onSelect,
  onClose,
  selectedOption,
}) => {
  const { t } = useTranslation();
  return (
    // <div
    //   className={`fixed w-full left-0 top-4  h-full bg-white p-5 rounded-lg transition-all duration-500 ease-linear shadow-[0px_4px_4px_0px_#00000040] ${
    //     isOpen
    //       ? "max-h-[100vh] z-30 opacity-100"
    //       : "max-h-0 opacity-0 pointer-events-none"
    //   }`}
    //   style={{
    //     boxShadow: isOpen
    //       ? "0px 4px 4px 0px #00000040, 0px 4px 4px #00000040 inset"
    //       : "none",
    //   }}
    // >
    <div
      className={`absolute w-full left-0 top-11 h-[4rem] overflow-y-scroll bg-white p-3  transition-all duration-500 ease-linear shadow-[0px_4px_4px_0px_#00000040] ${
        isOpen
          ? "max-h-[100vh] z-30 opacity-100"
          : "max-h-0 opacity-0 pointer-events-none"
      }`}
      style={{
        boxShadow: isOpen
          ? "0px 4px 4px 0px #00000040, 0px 4px 4px #00000040 inset"
          : "none",
      }}
    >
      {/* Close Button */}
      {/* <button
        className="absolute top-0 right-3 text-[3rem] text-gray-600"
        onClick={onClose}
        aria-label="Close dropdown"
      >
        &times; 
      </button> */}
      {/* <p className="text-secondary font-bold">{title}</p> */}
      {/* Display the selected option or the first option if none is selected */}
      {/* <p className="text-[#333333] mt-2">
        {selectedOption ? selectedOption.name : options.length > 0 ? options[0].name : "No options available"}
      </p> */}
      <ul className="flex flex-col space-y-2">
        {/* <h1 className="font-bold text-secondary">{t('The Places')}</h1> */}
        {options.map((option, index) => (
          <li
            key={index}
            className={`text-[#2A66B7] border-solid text-[0.9rem] text-nowrap font-[700] cursor-pointer ${
              option.name === "Damascus" ? "text-secondary" : ""
            }  `}
            onClick={() => onSelect(option)} // Pass the entire option object
            role="option"
            aria-selected={false}
          >
            {option.name} {/* Render the name of the option */}
          </li>
        ))}
      </ul>
    </div>
  );
};

const SelectMobile = ({
  cityId,
  onApply,
  countryId,
  onPickupSelect,
  onDropoffSelect,
  onPickupDateSelect,
  onDropoffDateSelect,
  onClose,
}) => {
  // Create refs for all dropdown containers
  const dropdownRef1 = useRef(null);
  const dropdownRef2 = useRef(null);
  const calendarRef1 = useRef(null);
  const calendarRef2 = useRef(null);
  const filterRef = useRef(null);

  // Add click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef1.current &&
        !dropdownRef1.current.contains(event.target)
      ) {
        setIsOpen1(false);
      }
      if (
        dropdownRef2.current &&
        !dropdownRef2.current.contains(event.target)
      ) {
        setIsOpen2(false);
      }
      if (
        calendarRef1.current &&
        !calendarRef1.current.contains(event.target)
      ) {
        setIsCalendarOpen(false);
      }
      if (
        calendarRef2.current &&
        !calendarRef2.current.contains(event.target)
      ) {
        setIsCalendarOpen2(false);
      }
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setCarFilterVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dropOffDate = new Date();
  dropOffDate.setDate(dropOffDate.getDate() + 13);

  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [carFilterVisible, setCarFilterVisible] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isCalendarOpen2, setIsCalendarOpen2] = useState(false);
  const [selectedOption1, setSelectedOption1] = useState(null); // Pickup
  const [selectedOption2, setSelectedOption2] = useState(null); // Drop-off
  const [selectedDate, setSelectedDate] = useState(tomorrow); // default value is tomorrow for pick up date
  const [selectedDateEnd, setSelectedDateEnd] = useState(dropOffDate);
  const [options, setOptions] = useState([]); // State for dropdown options
  const [errorMessage, setErrorMessage] = useState(""); // State for error message

  const { data: dataFilter } = useFetchData(`cities/${cityId}/places`);

  useEffect(() => {
    if (dataFilter && dataFilter.data) {
      const fetchedOptions = dataFilter.data.map((place) => ({
        id: place.id,
        name: place.name,
      }));
      setOptions(fetchedOptions); // Set the options state
    }
  }, [dataFilter]);

  useEffect(() => {
    if (selectedDate) {
      const newDropOffDate = new Date(selectedDate);
      newDropOffDate.setDate(newDropOffDate.getDate() + 13);
      setSelectedDateEnd(newDropOffDate);
      onDropoffDateSelect(newDropOffDate.toISOString().split("T")[0]); // Update drop-off date in parent
    }
  }, [selectedDate]);

  const handleSelect1 = (selectedOption) => {
    setSelectedOption1(selectedOption);
    setIsOpen1(false);
    onPickupSelect(selectedOption.id, selectedOption.name); // Pass both ID and name
    setErrorMessage("");
    if (selectedDate) {
      onPickupDateSelect(selectedDate.toISOString().split("T")[0]); // Format date as YYYY-MM-DD
    }
    setSelectedOption2({ id: selectedOption.id, name: t("the same place") });
    onDropoffSelect(selectedOption.id, t("the same place"));
  };

  const handleSelect2 = (selectedOption) => {
    setSelectedOption2(selectedOption);
    setIsOpen2(false);
    if (selectedDateEnd < selectedDate) {
      // Check if drop-off date is before pick-up date
      setErrorMessage("Drop-off date cannot be before pickup date."); // Set error message
      return; // Exit early if there's an error
    }
    onDropoffSelect(selectedOption.id, selectedOption.name); // Call the drop-off select callback
    setErrorMessage("");
    if (selectedDateEnd) {
      onDropoffDateSelect(selectedDateEnd.toISOString().split("T")[0]); // Format date as YYYY-MM-DD
    }
  };

  useEffect(() => {
    if (!selectedOption1 && options.length > 0) {
      const firstOption = options[0];
      handleSelect1(firstOption); // Automatically select the first option
    }
  }, [options]);

  const handleCarFilterToggle = () => {
    setCarFilterVisible((prev) => !prev);
  };

  const getDayClassName = (date) => {
    const day = date.getDate();
    if ([1, 2, 3, 4, 5, 6, 28, 29, 30, 31].includes(day)) {
      return "red-day"; // Apply the red-day class for these days
    }
    return ""; // No class for other days
  };

  // const toggleBodyScroll = (isLocked) => {
  //   if (isLocked) {
  //     document.body.style.overflow = "hidden"; // Prevent scrolling
  //   } else {
  //     document.body.style.overflow = ""; // Allow scrolling
  //   }
  // };

  // useEffect(() => {
  //   toggleBodyScroll(carFilterVisible); // Lock scroll based on filter visibility
  //   return () => {
  //     toggleBodyScroll(false); // Ensure scroll is unlocked on component unmount
  //   };
  // }, [carFilterVisible]);
  const handleCloseDropdown1 = () => {
    setIsOpen1(false);
  };

  const handleCloseDropdown2 = () => {
    setIsOpen2(false);
  };
  const handleCloseCalender1 = () => {
    setIsCalendarOpen(false);
    cosnole.log("ghgd0", dhhd);
  };
  const { t } = useTranslation();
  // Add state for all filter selections
  const [filterSelections, setFilterSelections] = useState({
    insuranceIds: [],
    gearBoxIds: [],
    engineIds: [],
    additionalServicesIds: [],
    driveType: [],
    despositIds: [],
    paymentIds: [],
    diplacementIds: { min: null, max: null },
    yearIds: null,
    experienceIds: null,
    brandIds: [],
    borderIds: [],
    fuelIds: { min: null, max: null },
    minPrice: null,
    maxPrice: null,
    ageIds: null,
  });
  const handleApply = (
    insuranceIds,
    gearBoxIds,
    engineIds,
    additionalServicesIds,
    driveType,
    despositIds,
    paymentIds,
    diplacementIds,
    yearIds,
    experienceIds,
    brandIds,
    borderIds,
    fuelIds,
    minPrice,
    maxPrice,
    ageIds
  ) => {
    setFilterSelections({
      insuranceIds,
      gearBoxIds,
      engineIds,
      additionalServicesIds,
      driveType,
      despositIds,
      paymentIds,
      diplacementIds,
      yearIds,
      experienceIds,
      brandIds,
      borderIds,
      fuelIds,
      minPrice,
      maxPrice,
      ageIds,
    });

    if (onApply) {
      onApply(
        insuranceIds,
        gearBoxIds,
        engineIds,
        additionalServicesIds,
        driveType,
        despositIds,
        paymentIds,
        diplacementIds,
        yearIds,
        experienceIds,
        brandIds,
        borderIds,
        fuelIds,
        minPrice,
        maxPrice,
        ageIds
      );
    }

    setCarFilterVisible(false);
  };
  return (
    <div className="container mx-auto grid place-items-center">
      <div className="absolute top-[75%] md:top-[95%] rounded-lg w-full bg-[#2A66B7] py-[1rem] px-[1rem]">
        <div className="flex flex-col gap-y-2">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-2">
            {/* First Dropdown for Pickup */}
            <div
              ref={dropdownRef1}
              className="relative  w-full bg-white h-[3rem] rounded-lg px-[0.8rem] flex justify-between items-center py-[0.2rem]"
            >
              <div className="flex items-center">
                <img src={gps} className="w-[1rem]" alt="GPS icon" />
                <div className="flex flex-col px-[0.3rem]">
                  <p className="text-[0.6rem] leading-[1.3rem] text-nowrap">
                    {t("Pick-up place")}
                  </p>
                  <p className="text-[0.6rem] leading-[1rem] text-secondary text-nowrap font-[700]">
                    {selectedOption1 ? selectedOption1.name : "Select Pickup"}
                  </p>
                </div>
              </div>
              <button
                className="text-[1.5rem] text-[#333333] focus:outline-none"
                onClick={() => setIsOpen1(!isOpen1)}
                aria-haspopup="true"
                aria-expanded={isOpen1}
              >
                {i18next.language == "ar" ? (
                  <IoMdArrowDropleft
                    style={{
                      transform: isOpen1 ? "rotate(90deg)" : "rotate(0deg)",
                      transition: "transform .5s ease",
                    }}
                  />
                ) : (
                  <IoMdArrowDropright
                    style={{
                      transform: isOpen1 ? "rotate(-90deg)" : "rotate(0deg)",
                      transition: "transform .5s ease",
                    }}
                  />
                )}
              </button>
              <DropdownMenu
                isOpen={isOpen1}
                options={options}
                onSelect={handleSelect1}
                onClose={handleCloseDropdown1} // Pass close function
                title={t("Pick-up place")}
                selectedOption={selectedOption1}
              />
            </div>
            {/* Second Dropdown for Drop-off */}
            <div
              ref={dropdownRef2}
              className="relative w-full bg-white rounded-lg h-[3rem] px-[0.8rem] flex justify-between items-center py-[0.2rem]"
            >
              <div className="flex items-center">
                <img src={gps} className="w-[1rem]" alt="GPS icon" />
                <div className="flex flex-col px-[0.3rem]">
                  <p className="text-[0.6rem] leading-[1.3rem] text-nowrap">
                    {t("Drop-off place")}
                  </p>
                  <p className="text-[0.6rem] leading-[1rem] text-secondary text-nowrap font-[700]">
                    {selectedOption2?.name || "Select Drop-off"}
                  </p>
                </div>
              </div>
              <button
  className="text-[1.5rem] text-[#333333] focus:outline-none"
  onClick={() => setIsOpen2(!isOpen2)}
  aria-haspopup="true"
  aria-expanded={isOpen2}
>
  {i18next.language == "ar" ? (
    <IoMdArrowDropleft
      style={{
        transform: isOpen2 ? "rotate(90deg)" : "rotate(0deg)",
        transition: "transform .5s ease",
      }}
    />
  ) : (
    <IoMdArrowDropright
      style={{
        transform: isOpen2 ? "rotate(-90deg)" : "rotate(0deg)",
        transition: "transform .5s ease",
      }}
    />
  )}
</button>
              <DropdownMenu
                defaultOption={options[0]}
                isOpen={isOpen2}
                options={options}
                onSelect={handleSelect2}
                onClose={handleCloseDropdown2} // Pass close function
                title={t("Drop-off place")}
                selectedOption={selectedOption2}
              />
            </div>
          </div>
          <div className="grid relative grid-cols-2 md:grid-cols-2 gap-2">
            {/* Pick-up Date */}
            <div
              ref={calendarRef1} // Add ref here
              className=" w-full bg-white rounded-lg h-[3rem] px-[0.8rem] flex justify-between items-center py-[0.2rem]"
            >
              <div className="flex items-center">
                <img src={calender} className="w-[1rem]" alt="Calendar icon" />
                <div className="flex flex-col px-[0.3rem]">
                  <p className="text-[0.6rem] leading-[1.3rem] text-nowrap">
                    {t("Pick-up date")}
                  </p>
                  <p className="text-[0.6rem] leading-[1rem] text-secondary font-bold text-nowrap">
                    {selectedDate
                      ? selectedDate.toLocaleDateString()
                      : "Select Date"}
                  </p>
                </div>
              </div>
<button
  className="text-[1.5rem] text-[#333333]"
  onClick={() => {
    setIsCalendarOpen(!isCalendarOpen);
    setIsOpen1(false);
    setIsOpen2(false);
    setIsCalendarOpen2(false);
  }}
  aria-haspopup="true"
  aria-expanded={isCalendarOpen}
>
  {i18next.language == "ar" ? (
    <IoMdArrowDropleft
      style={{
        transform: isCalendarOpen ? "rotate(90deg)" : "rotate(0deg)",
        transition: "transform .5s ease",
      }}
    />
  ) : (
    <IoMdArrowDropright
      style={{
        transform: isCalendarOpen ? "rotate(-90deg)" : "rotate(0deg)",
        transition: "transform .5s ease",
      }}
    />
  )}
</button>

              {/* Calendar Dropdown */}
              <div
                className={`absolute z-30 left-0 right-0 top-full mt-1 bg-white py-2 p-5 shadow-lg rounded-lg transition-all duration-500 ease-linear ${
                  isCalendarOpen
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <button
                  onClick={() => setIsCalendarOpen(false)}
                  className="absolute top-0 right-3 text-[1.5rem] text-gray-600"
                  aria-label="Close calendar"
                >
                  &times;
                </button>
                <p className="px-[0.8rem] text-[#333333] font-bold">
                  {t("Pick-up date")}
                </p>
                <p className="px-[0.8rem] text-secondary font-bold">
                  {selectedDate
                    ? selectedDate.toLocaleDateString()
                    : "Select Date"}
                </p>
                <div className="mt-4">
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date) => {
                      setSelectedDate(date || tomorrow);
                      if (date) {
                        onPickupDateSelect(date.toISOString().split("T")[0]);
                        const newDropOffDate = new Date(date);
                        newDropOffDate.setDate(newDropOffDate.getDate() + 13);
                        setSelectedDateEnd(newDropOffDate);
                        onDropoffDateSelect(
                          newDropOffDate.toISOString().split("T")[0]
                        );
                      }
                      setIsCalendarOpen(false);
                    }}
                    inline
                    dayClassName={getDayClassName}
                  />
                </div>
              </div>
            </div>

            {/* Drop-off Date */}
            <div
              ref={calendarRef2} // Add ref here
              className=" w-full h-[3rem] bg-white rounded-lg px-[0.8rem] flex justify-between items-center py-[0.2rem]"
            >
              <div className="flex items-center">
                <img src={calender} className="w-[1rem]" alt="Calendar icon" />
                <div className="flex flex-col px-[0.3rem]">
                  <p className="text-[0.6rem] leading-[1.3rem] text-nowrap">
                    {t("Drop-off date")}
                  </p>
                  <p className="text-[0.6rem] leading-[1rem] text-secondary font-bold">
                    {selectedDateEnd?.toLocaleDateString()}
                  </p>
                  {errorMessage && (
                    <div className="text-red-500 text-sm mt-2">
                      {errorMessage}
                    </div>
                  )}
                </div>
              </div>

              <button
                className="text-[1.5rem] text-[#333333]"
                onClick={() => {
                  setIsCalendarOpen2(!isCalendarOpen2);
                  setIsOpen1(false);
                  setIsOpen2(false);
                  setIsCalendarOpen(false); // Close other calendar if open
                }}
                aria-haspopup="true"
                aria-expanded={isCalendarOpen2}
              >
                {i18next.language == "ar" ? (
                  <IoMdArrowDropleft
                    style={{
                      transform: isCalendarOpen2 ? "rotate(90deg)" : "rotate(0deg)",
                      transition: "transform .5s ease",
                    }}
                  />
                ) : (
                  <IoMdArrowDropright
                    style={{
                      transform: isCalendarOpen2 ? "rotate(-90deg)" : "rotate(0deg)",
                      transition: "transform .5s ease",
                    }}
                  />
                )}
              </button>

              {/* Calendar Dropdown */}
              <div
                className={`absolute z-30 left-0 right-0 top-full mt-1 bg-white p-5 shadow-lg rounded-lg transition-all duration-500 ease-linear ${
                  isCalendarOpen2
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <button
                  onClick={() => setIsCalendarOpen2(false)}
                  className="absolute top-0 right-3 text-[1.5rem] text-gray-600"
                  aria-label="Close calendar"
                >
                  &times;
                </button>
                <p className="px-[0.8rem] text-[#333333] font-bold">
                  {t("Drop-off date")}
                </p>
                <p className="px-[0.8rem] text-secondary font-bold">
                  {selectedDateEnd?.toLocaleDateString()}
                </p>
                <div className="mt-4">
                  <DatePicker
                    selected={selectedDateEnd}
                    onChange={(date) => {
                      if (date && date >= selectedDate) {
                        setSelectedDateEnd(date);
                        onDropoffDateSelect(date.toISOString().split("T")[0]);
                        setErrorMessage("");
                      } else if (date && date < selectedDate) {
                        setErrorMessage(
                          "Drop-off date cannot be before pickup date."
                        );
                      }
                      setIsCalendarOpen2(false);
                    }}
                    inline
                    dayClassName={getDayClassName}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Filter Icon and Car Filter Modal */}
          <div
            ref={filterRef} // Add ref here
            className="relative w-full bg-secondary rounded-lg px-[1rem] flex justify-center items-center py-[0.2rem]"
          >
            <div
              className="flex gap-x-2 items-center cursor-pointer"
              onClick={handleCarFilterToggle}
            >
              <div>
                <p className="text-white">{t("Filters")}</p>
              </div>
              <div>
                <img src={filter} alt="Filter icon" />
              </div>
            </div>
            {/* Car Filter Modal */}
            <div
              className={` fixed  w-[100%] h-[100%] overflow-y-auto right-0 top-0 bg-white p-5 shadow-lg rounded-lg transition-all duration-500 ease-linear ${
                carFilterVisible
                  ? "z-30 opacity-100"
                  : "max-h-0 opacity-0 overflow-hidden"
              }`}
              style={{
                boxShadow: carFilterVisible
                  ? "0px 4px 4px 0px #00000040 inset"
                  : "none",
              }}
            >
              <button
                onClick={() => setCarFilterVisible(false)}
                className="absolute top-0 right-3 text-[3rem] text-gray-600"
                aria-label="Close calendar"
              >
                &times; {/* This is the 'X' character */}
              </button>
              <CarFilter
                countryId={countryId}
                onApply={handleApply}
                initialSelections={filterSelections} // Pass the current selections
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectMobile;
