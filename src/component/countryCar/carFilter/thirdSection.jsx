import React, { useState, useEffect, useRef } from "react";
import TextField from "@mui/material/TextField";
import { IoIosArrowDown } from "react-icons/io";
import { useTranslation } from "react-i18next";

const DropdownMenu = ({ isOpen, options, onSelect }) => {
  return (
    <div
      className={`absolute w-full left-0 bg-white p-2 shadow-lg rounded-lg transition-all duration-500 ease-linear ${
        isOpen
          ? "max-h-72 opacity-100 border border-[#e5e7eb]"
          : "max-h-0 opacity-0 pointer-events-none"
      }`}
      style={{
        zIndex: 10,
      }}
    >
      <ul className="flex flex-col space-y-2">
        {options?.map((option, index) => (
          <li
            key={index}
            className="text-[#313144] font-[500] text-[0.7rem] cursor-pointer pb-2"
            onClick={() => onSelect(option)}
            role="option"
            aria-selected={false}
          >
            {option.label}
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

  const { t } = useTranslation();

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className="flex justify-between items-center bg-white p-3 border rounded-lg cursor-pointer"
        onClick={() => toggleDropdown(!isOpen)}
      >
        <span className="font-[500] text-[#313144] text-[0.7rem]">
          {selectedOption ? selectedOption.label : t('Select')}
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

const ThirdSection = ({
  onPriceChange,
  carFilter,
  onEngineDisplacementChange,
  onYearChange,
  onFuelChange,
  reset,
  initialSelections
}) => {
  const [isOpenDropdown1, setIsOpenDropdown1] = useState(false);
  const [isOpenDropdown2, setIsOpenDropdown2] = useState(false);
  const [isOpenFuelConsumption1, setIsOpenFuelConsumption1] = useState(false);
  const [isOpenFuelConsumption2, setIsOpenFuelConsumption2] = useState(false);
  const [isOpenYearOfManufacture, setIsOpenYearOfManufacture] = useState(false);
  
  // Initialize state with initialSelections
  const [selectedOption1, setSelectedOption1] = useState(initialSelections?.diplacementIds?.min || null);

  
  const [selectedOption2, setSelectedOption2] = useState(initialSelections?.diplacementIds?.max || null);

  
  const [selectedFuelConsumption1, setSelectedFuelConsumption1] = useState(
    initialSelections?.fuelIds?.min ? { label: initialSelections.fuelIds.min } : null
  );
  
  const [selectedFuelConsumption2, setSelectedFuelConsumption2] = useState(
    initialSelections?.fuelIds?.max ? { label: initialSelections.fuelIds.max } : null
  );
  
  const [selectedYear, setSelectedYear] = useState(
    initialSelections?.yearIds ? { label: initialSelections.yearIds.toString() } : null
  );
  
  const [minPrice, setMinPrice] = useState(initialSelections?.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(initialSelections?.maxPrice || "");

  const handlePriceChange = () => {
    onPriceChange(minPrice, maxPrice);
  };

  useEffect(() => {
    handlePriceChange();
  }, [minPrice, maxPrice]);

  // Extract engine displacements from carFilter and convert to array
const engineDisplacementsOptions = carFilter?.engineDisplacements
    ? Object.entries(carFilter.engineDisplacements).map(([key, value]) => ({
        key,
        label: value,
      }))
    : [];

  // Extract fuel consumption options from carFilter
  const fuelConsumptionOptions =
    carFilter?.fuel_consumption?.map((label) => ({ label })) || [];

  const yearOptions =
    carFilter?.years_of_manufacture?.map((year) => ({
      label: year.toString(),
    })) || [];

useEffect(() => {
    onEngineDisplacementChange(selectedOption1, selectedOption2);
  }, [selectedOption1, selectedOption2, onEngineDisplacementChange]);
  useEffect(() => {
    if (initialSelections) {
      setSelectedOption1(initialSelections?.diplacementIds?.min || null);
      setSelectedOption2(initialSelections?.diplacementIds?.max || null);
    }
  }, [initialSelections]);
  useEffect(() => {
    if (selectedYear) {
      onYearChange(selectedYear.label);
    }
  }, [selectedYear, onYearChange]);

  useEffect(() => {
    if (selectedFuelConsumption1 || selectedFuelConsumption2) {
      onFuelChange(
        selectedFuelConsumption1 ? selectedFuelConsumption1.label : null,
        selectedFuelConsumption2 ? selectedFuelConsumption2.label : null
      );
    }
  }, [selectedFuelConsumption1, selectedFuelConsumption2, onFuelChange]);

  // reset filters
  useEffect(() => {
    if (reset) {
      setSelectedOption1(null);
      setSelectedOption2(null);
      setSelectedFuelConsumption1(null);
      setSelectedFuelConsumption2(null);
      setSelectedYear(null);
      setMinPrice("");
      setMaxPrice("");
    }
  }, [reset]);

  const { t } = useTranslation();

  return (
    <div className="grid md:grid-cols-4 gap-12 py-4">
      <div className="flex-col">
        <h1 className="text-[#666666] font-[700] text-[0.9rem] leading-[1.3rem]">
          {t('Cost per Day')}
        </h1>
        <div className="flex flex-row">
          <TextField
            id="outlined-basic-from"
            label={t('From')}
            variant="outlined"
            fullWidth
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            InputProps={{ style: { height: "3rem", textAlign: "center" } }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#2A66B7",
                },
              },
              "& .MuiInputLabel-root": {
                color: "#313144",
                fontSize: "1rem",
                fontFamily: "bold",
              },
            }}
          />
          <TextField
            id="outlined-basic-to"
            label={t("To")}
            variant="outlined"
            fullWidth
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            InputProps={{ style: { height: "3rem", textAlign: "center" } }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#2A66B7",
                },
              },
              "& .MuiInputLabel-root": {
                color: "#313144",
                fontSize: "1rem",
                fontFamily: "bold",
              },
            }}
          />
        </div>
      </div>
      <div className="flex-col">
        <h1 className="text-[#666666] font-[700] text-[0.9rem] text-nowrap leading-[1.3rem]">
          {t('Engine Displacement (l)')}
        </h1>
        <div className="flex flex-row gap-x-1">
          <CustomDropdown
            options={engineDisplacementsOptions}
            selectedOption={selectedOption1}
            setSelectedOption={setSelectedOption1}
            isOpen={isOpenDropdown1}
            toggleDropdown={setIsOpenDropdown1}
          />
       
          <CustomDropdown
            options={engineDisplacementsOptions}
            selectedOption={selectedOption2}
            setSelectedOption={setSelectedOption2}
            isOpen={isOpenDropdown2}
            toggleDropdown={setIsOpenDropdown2}
          />
        </div>
      </div>
      <div className="flex-col">
        <h1 className="text-[#666666] font-[700] text-nowrap text-[0.9rem] leading-[1.3rem]">
          {t('Fuel Consumption')}
        </h1>
        <div className="flex flex-row gap-x-1">
          <CustomDropdown
            options={fuelConsumptionOptions}
            selectedOption={selectedFuelConsumption1}
            setSelectedOption={setSelectedFuelConsumption1}
            isOpen={isOpenFuelConsumption1}
            toggleDropdown={setIsOpenFuelConsumption1}
          />
          <CustomDropdown
            options={fuelConsumptionOptions}
            selectedOption={selectedFuelConsumption2}
            setSelectedOption={setSelectedFuelConsumption2}
            isOpen={isOpenFuelConsumption2}
            toggleDropdown={setIsOpenFuelConsumption2}
          />
        </div>
      </div>
      <div className="flex-col">
        <h1 className="text-[#666666] font-[700] text-[0.9rem] leading-[1.3rem]">
          {t('Year of Manufacture')}
        </h1>
        <div className="flex flex-row gap-x-1">
          <CustomDropdown
            options={yearOptions}
            selectedOption={selectedYear}
            setSelectedOption={setSelectedYear}
            isOpen={isOpenYearOfManufacture}
            toggleDropdown={setIsOpenYearOfManufacture}
          />
        </div>
      </div>
    </div>
  );
};

export default ThirdSection;