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
// Custom hook for handling clicks outside elements
const useClickOutside = (refs, callback) => {
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isOutside = refs.every(ref => 
        ref.current && !ref.current.contains(event.target)
      );
      if (isOutside) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [refs, callback]);
};
const DropdownMenu = ({ isOpen, options, onSelect }) => {
  return (
    <div
      className={`absolute -z-10 w-[97%] left-1 top-[92%] bg-white p-5 rounded-lg transition-all duration-500 ease-linear shadow-[0px_4px_4px_0px_#00000040] ${
        isOpen
          ? "max-h-72 opacity-100"
          : "max-h-0 opacity-0 pointer-events-none"
      } `}
      style={{
        boxShadow: isOpen
          ? "0px 4px 4px 0px #00000040, 0px 4px 4px #00000040 inset"
          : "none",
        top: "calc(100% - 5px)",
      }}
    >
      <ul className="flex flex-col space-y-2">
        {options.map((option, index) => (
          <li
            key={index}
            className={`text-[#2A66B7] font-[700] cursor-pointer border-b-[0.1rem] ${
              option.name === "Damascus" ? "text-secondary" : ""
            } border-solid border-[#959595] pb-2 ${
              index === options.length - 1 ? "border-none" : ""
            }`}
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

const Select = ({
  cityId,
  onApply,
  countryId,
  onPickupSelect,
  onDropoffSelect,
  onPickupDateSelect,
  onDropoffDateSelect,
}) => {
  // Create refs for each dropdown
  const dropdownRef1 = useRef(null);
  const dropdownRef2 = useRef(null);
  const calendarRef1 = useRef(null); // Pickup date
  const calendarRef2 = useRef(null); // Dropoff date
  const carFilterRef = useRef(null); // Car filter
  // Handle click outside for all dropdowns and date pickers
  useClickOutside(
    [dropdownRef1, dropdownRef2, calendarRef1, calendarRef2, carFilterRef],
    () => {
      setIsOpen1(false);
      setIsOpen2(false);
      setIsCalendarOpen(false);
      setIsCalendarOpen2(false);
      setCarFilterVisible(false);
    }
  );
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

  // take the default value for pick up date is tomorrow
  const { t } = useTranslation();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  // Set default value for drop off date to 13 days from today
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
  const [pickupErrorMessage, setPickupErrorMessage] = useState(""); // State for pickup date error message

  const { data: dataFilter } = useFetchData(`cities/${cityId}/places`);
  // this is to show teh default values of drop off date in the
  useEffect(() => {
    if (selectedDate) {
      const newDropOffDate = new Date(selectedDate);
      newDropOffDate.setDate(newDropOffDate.getDate() + 13);
      setSelectedDateEnd(newDropOffDate);
      onDropoffDateSelect(newDropOffDate.toISOString().split("T")[0]); // Update drop-off date in parent
    }
  }, [selectedDate]);
  useEffect(() => {
    if (dataFilter && dataFilter.data) {
      const fetchedOptions = dataFilter.data.map((place) => ({
        id: place.id,
        name: place.name,
      }));
      setOptions(fetchedOptions); // Set the options state
    }
  }, [dataFilter]);

  const handleSelect1 = (selectedOption) => {
    setSelectedOption1(selectedOption);
    setIsOpen1(false);
    onPickupSelect(selectedOption.id, selectedOption.name); // Pass both ID and name

    setErrorMessage("");

    // Call the parent function to handle date selection for pickup
    if (selectedDate) {
      onPickupDateSelect(selectedDate.toISOString().split("T")[0]); // Format date as YYYY-MM-DD
    }
    setSelectedOption2({ id: selectedOption.id, name: t("the same place") });
    onDropoffSelect(selectedOption.id, t("the same place"));
  };
  useEffect(() => {
    console.log("Selected Option 1:", selectedOption1);
  }, [selectedOption1]);

  const handleSelect2 = (selectedOption) => {
    setSelectedOption2(selectedOption);
    setIsOpen2(false);
    if (selectedDateEnd < selectedDate) {
      // Check if drop-off date is before pick-up date
      setErrorMessage(t("Drop-off date cannot be before pickup date."));
      return; // Exit early if there's an error
    }
    onDropoffSelect(selectedOption.id, selectedOption.name); // Call the drop-off select callback
    setErrorMessage("");

    // Call the parent function to handle date selection for drop-off
    if (selectedDateEnd) {
      onDropoffDateSelect(selectedDateEnd.toISOString().split("T")[0]); // Format date as YYYY-MM-DD
    }
  };
  /* to put the first place if not choose any place */
  useEffect(() => {
    if (!selectedOption1 && options.length > 0) {
      const firstOption = options[0];
      handleSelect1(firstOption); // Automatically select the first option
    }
  }, [options]);
  const handleCarFilterToggle = () => {
    setCarFilterVisible((prev) => !prev);
  };

 
  const toggleBodyScroll = (isLocked) => {
    if (isLocked) {
      document.body.style.overflow = "hidden"; // Prevent scrolling
    } else {
      document.body.style.overflow = ""; // Allow scrolling
    }
  };

  useEffect(() => {
    toggleBodyScroll(carFilterVisible); // Lock scroll based on filter visibility

    return () => {
      toggleBodyScroll(false); // Ensure scroll is unlocked on component unmount
    };
  }, [carFilterVisible]);

  const isArabic = i18next.language === "ar";
  return (
    <div className="container mx-auto grid place-items-center">
      <div className="absolute top-[92%] rounded-lg w-[90%] bg-[#2A66B7] py-[0.6rem] px-[1rem] z-30">
        <div className="lg:flex gap-x-2">
          {/* First Dropdown for Pickup */}
          <div
            ref={dropdownRef1}
            className="relative w-[45%] bg-white rounded-lg px-[0.8rem] flex justify-between items-center py-[0.4rem]"
          >
            <div className="flex items-center">
              <img src={gps} className="w-[2rem]" alt="GPS icon" />
              <div className="flex flex-col px-[0.3rem]">
                <p className="text-[0.7rem] leading-[1.3rem]">
                  {t("Pick-up place")}
                </p>
                <p className="text-[0.8rem] leading-[1rem] text-secondary font-[700]">
                  {selectedOption1 ? selectedOption1.name : "Select Pickup"}
                </p>
              </div>
            </div>
            <button
              className="text-[2rem] text-[#333333] focus:outline-none"
              onClick={() => setIsOpen1(!isOpen1)}
              aria-haspopup="true"
              aria-expanded={isOpen1}
            >
              {isArabic ? (
                <IoMdArrowDropleft
                  style={{
                    transform: isOpen1 ? "rotate(-90deg)" : "rotate(0deg)",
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
            />
          </div>

          {/* Second Dropdown for Drop-off */}
          <div
            ref={dropdownRef2}
            className="relative w-[45%] bg-white rounded-lg px-[0.8rem] flex justify-between items-center"
          >
            <div className="flex items-center">
              <img src={gps} className="w-[2rem]" alt="GPS icon" />
              <div className="flex flex-col px-[0.3rem]">
                <p className="text-[0.7rem] leading-[1.3rem]">
                  {t("Drop-off place")}
                </p>
                <p className="text-[0.8rem] leading-[1rem] text-secondary font-[700]">
                  {selectedOption2?.name}
                  {/* Display "the same place" if no specific drop-off is chosen */}
                </p>
              </div>
            </div>
            <button
              className="text-[2rem] text-[#333333] focus:outline-none"
              onClick={() => setIsOpen2(!isOpen2)}
              aria-haspopup="true"
              aria-expanded={isOpen2}
            >
              {isArabic ? (
                <IoMdArrowDropleft
                  style={{
                    transform: isOpen2 ? "rotate(-90deg)" : "rotate(0deg)",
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
              isOpen={isOpen2}
              options={options}
              onSelect={handleSelect2}
            />
          </div>

          {/* Calendar Dropdown for Pick-up Date */}
          <div
            ref={calendarRef1}
            className="relative w-full bg-white rounded-lg px-[0.8rem] flex justify-between items-center"
          >
            <div className="flex items-center">
              <img src={calender} className="w-[2rem]" alt="Calendar icon" />
              <div className="flex flex-col px-[0.3rem]">
                <p className="text-[0.7rem] leading-[1.3rem]">
                  {t("Pick-up date")}
                </p>
                <p className="text-[0.8rem] leading-[1rem] text-secondary font-bold">
                  {selectedDate
                    ? selectedDate.toLocaleDateString()
                    : "Select Date"}
                </p>
              </div>
              {pickupErrorMessage && (
                <div className="text-red-500 text-sm mt-2">
                  {t(pickupErrorMessage)}
                </div>
              )}
            </div>

            <button
              className="text-[2rem] text-[#333333]"
              onClick={() => {
                setIsCalendarOpen(!isCalendarOpen);
                setIsOpen1(false);
                setIsOpen2(false);
              }}
              aria-haspopup="true"
              aria-expanded={isCalendarOpen}
            >
              {isArabic ? (
                <IoMdArrowDropleft
                  style={{
                    transform: isCalendarOpen
                      ? "rotate(-90deg)"
                      : "rotate(0deg)",
                    transition: "transform .5s ease",
                  }}
                />
              ) : (
                <IoMdArrowDropright
                  style={{
                    transform: isCalendarOpen
                      ? "rotate(-90deg)"
                      : "rotate(0deg)",
                    transition: "transform .5s ease",
                  }}
                />
              )}
            </button>

            <div
              className={`${isArabic ? "left-0" : "right-0"} ${
                isCalendarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
              } absolute -z-10 w-full left-1 top-full bg-white p-5 shadow-lg rounded-lg transition-all ease-linear  duration-500`}
            >
              <DatePicker
                selected={selectedDate}
                onChange={(date) => {
                  if (date && date < new Date()) {
                    // Check if the selected date is in the past
                    setPickupErrorMessage(
                      t("Pick-up date cannot be in the past.")
                    ); // Set error message
                  } else {
                    setPickupErrorMessage(""); // Clear error message if the date is valid
                    setSelectedDate(date || tomorrow); // Use tomorrow's date if no date is selected
                    onPickupDateSelect(date.toISOString().split("T")[0]); // Pass formatted date to parent

                    // Update drop-off date to be 13 days after the selected pick-up date
                    const newDropOffDate = new Date(date);
                    newDropOffDate.setDate(newDropOffDate.getDate() + 13);
                    setSelectedDateEnd(newDropOffDate);
                    onDropoffDateSelect(
                      newDropOffDate.toISOString().split("T")[0]
                    ); // Update drop-off date in parent
                    setIsCalendarOpen(false);
                  }
                }}
                inline
              />
            </div>
          </div>

          {/* Calendar Dropdown for Due Date */}
          <div
            ref={calendarRef2}
            className="relative w-full bg-white rounded-lg px-[0.8rem] flex justify-between items-center"
          >
            <div className="flex items-center">
              <img src={calender} className="w-[2rem]" alt="Calendar icon" />
              <div className="flex flex-col px-[0.3rem]">
                <p className="text-[0.7rem] leading-[1.3rem]">
                  {t("Drop-off date")}
                </p>
                <p className="text-[0.8rem] leading-[1rem] text-secondary font-bold">
                  {selectedDateEnd?.toLocaleDateString()}
                </p>
              </div>
              {errorMessage && (
                <div className="text-red-500 text-sm mt-2">
                  {t(errorMessage)}
                </div>
              )}
            </div>

            <button
              className="text-[2rem] text-[#333333]"
              onClick={() => {
                setIsCalendarOpen2(!isCalendarOpen2);
                setIsOpen1(false);
                setIsOpen2(false);
              }}
              aria-haspopup="true"
              aria-expanded={isCalendarOpen2}
            >
              {isArabic ? (
                <IoMdArrowDropleft
                  style={{
                    transform: isCalendarOpen2
                      ? "rotate(-90deg)"
                      : "rotate(0deg)",
                    transition: "transform .5s ease",
                  }}
                />
              ) : (
                <IoMdArrowDropright
                  style={{
                    transform: isCalendarOpen2
                      ? "rotate(-90deg)"
                      : "rotate(0deg)",
                    transition: "transform .5s ease",
                  }}
                />
              )}
            </button>

            <div
              className={`${isArabic ? "left-0" : "right-0"} ${
                isCalendarOpen2
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              } absolute -z-10 w-full left-1 top-full bg-white p-5 shadow-lg rounded-lg transition-all ease-linear  duration-500`}
            >
              <DatePicker
                selected={selectedDateEnd}
                onChange={(date) => {
                  if (date && date >= selectedDate) {
                    setSelectedDateEnd(date);
                    onDropoffDateSelect(date.toISOString().split("T")[0]);
                    setErrorMessage(""); // Clear error message when valid date is selected
                    setIsCalendarOpen2(false);
                  } else if (date && date < selectedDate) {
                    setErrorMessage(
                      "Drop-off date cannot be before pickup date."
                    ); // Set error message when invalid selection occurs
                  }
                }}
                inline
              />
            </div>
          </div>

          {/* Filter Icon and Car Filter Modal */}
          <div
            ref={carFilterRef}
            className="relative w-[10%] bg-secondary rounded-lg px-[1rem] flex justify-center items-center"
          >
            {/* Filter Icon */}
            <div
              className="flex items-center cursor-pointer"
              onClick={handleCarFilterToggle}
            >
              <img src={filter} alt="Filter icon" />
            </div>

            {/* Car Filter Modal */}
            <div
              className={`${
                isArabic ? "left-0" : "right-0"
              } scrollable-car-filter absolute -z-10 w-[55vw] max-h-96 overflow-y-auto  top-full bg-white p-5 shadow-lg rounded-lg transition-all duration-500 ease-linear ${
                carFilterVisible
                  ? " opacity-100"
                  : "max-h-0 opacity-0 overflow-hidden"
              }`}
              style={{
                boxShadow: carFilterVisible
                  ? "0px 4px 4px 0px #00000040 inset"
                  : "none",
                top: carFilterVisible ? "calc(100% + 5px)" : "calc(100% - 5px)",
              }}
            >
              {/* Render Car Filter Component */}
              {carFilterVisible && (
                <CarFilter
                  countryId={countryId}
                  onApply={handleApply}
                  initialSelections={filterSelections} // Pass the current selections
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Select;
