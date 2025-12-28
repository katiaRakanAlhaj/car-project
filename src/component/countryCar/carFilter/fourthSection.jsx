import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { IoIosArrowDown } from "react-icons/io";

const DropdownMenu = ({ isOpen, options, onSelect }) => {
  return (
    <div
      className={`absolute w-full left-0 bg-white p-2 shadow-lg rounded-lg transition-all duration-500 ease-linear ${
        isOpen ? "max-h-72 opacity-100 border border-[#e5e7eb]" : "max-h-0 opacity-0 pointer-events-none"
      }`}
      style={{
        zIndex: 10,
      }}
    >
      <ul className="flex flex-col space-y-2">
        {options?.map((option, index) => (
          <li
            key={index}
            className="text-[#313144] font-[500] text-[0.7rem] leading-[1.2rem] cursor-pointer pb-2"
            onClick={() => onSelect(option)}
            role="option"
            aria-selected={false}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
};

const CustomDropdown = ({
  options,
  selectedOption,
  setSelectedOption,
  isOpen,
  toggleDropdown,
}) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        toggleDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [toggleDropdown]);
  
  const {t} = useTranslation();

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className="flex justify-between items-center bg-white p-3 border rounded-lg cursor-pointer"
        onClick={() => toggleDropdown(!isOpen)}
      >
        <span className="font-[500] text-[#313144] text-[0.7rem]">
          {selectedOption || t('Choose an option')}
        </span>
        <IoIosArrowDown
          style={{
            transform: isOpen ? "rotate(-180deg)" : "rotate(0deg)",
            transition: "transform 0.5s ease",
          }}
        />
      </div>
      <DropdownMenu
        isOpen={isOpen}
        options={options}
        onSelect={(option) => {
          setSelectedOption(option);
          toggleDropdown(false);
        }}
      />
    </div>
  );
};

const FourthSection = ({reset, carFilter, onExperienceYearChange, onDriverAgeChange, initialSelections}) => {
  const [isOpenDropdown1, setIsOpenDropdown1] = useState(false);
  const [isOpenDropdown2, setIsOpenDropdown2] = useState(false);

  // Initialize state with initialSelections
  const [selectedOption1, setSelectedOption1] = useState(initialSelections?.ageIds?.toString() || "");
  const [selectedOption2, setSelectedOption2] = useState(initialSelections?.experienceIds?.toString() || "");

  // Extract years of manufacture from carFilter
  const yearsOfManufactureOptions = carFilter?.min_driving_experience?.map(experience => experience.toString());
  const driverAge = carFilter?.driver_age?.map(age => age.toString());

  const handleDrivingExperienceSelect = (selectedExperience) => {
    setSelectedOption2(selectedExperience);
    onExperienceYearChange(selectedExperience);
  };

  const handleDriverAgeSelect = (selectedAge) => {
    setSelectedOption1(selectedAge);
    onDriverAgeChange(selectedAge);
  };

  // for reset filters
  useEffect(() => {
    if (reset) {
      setSelectedOption1("");
      setSelectedOption2("");
    }
  }, [reset]);

  const {t} = useTranslation();

  return (
    <div className="grid md:grid-cols-12 gap-12 py-4">
      <div className="md:col-span-3">
        <h1 className="text-[#666666] font-[700] text-[0.9rem] leading-[1.3rem]">
          {t(`Driver’s age, years`)}
        </h1>
        <CustomDropdown
          options={driverAge}
          selectedOption={selectedOption1}
          setSelectedOption={handleDriverAgeSelect}
          isOpen={isOpenDropdown1}
          toggleDropdown={setIsOpenDropdown1}
        />
      </div>

      <div className="md:col-span-3">
        <h1 className="text-[#666666] text-nowrap font-[700] text-[0.9rem] leading-[1.3rem]">
          {t('Driving experience, years')}
        </h1>
        <CustomDropdown
          options={yearsOfManufactureOptions}
          selectedOption={selectedOption2}
          setSelectedOption={handleDrivingExperienceSelect}
          isOpen={isOpenDropdown2}
          toggleDropdown={setIsOpenDropdown2}
        />
      </div>
    </div>
  );
};

export default FourthSection;