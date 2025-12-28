import React, { useState, useRef, useEffect } from "react";
import {
  Grid,
  Checkbox,
  FormControlLabel,
  FormLabel,
  FormControl,
  FormGroup,
} from "@mui/material";
import { IoIosArrowDown } from "react-icons/io";
import { useTranslation } from "react-i18next";

const Dropdown = ({
  label,
  options,
  selectedOptions,
  onSelect,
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
    <Grid item xs={3}>
      <h1 className="text-[#666666] font-[700] text-[0.9rem] leading-[1.5rem]">
        {label}
      </h1>
      <div className="relative" ref={dropdownRef}>
        <div
          className={`flex justify-between items-center bg-white p-2 border rounded-lg cursor-pointer ${
            isOpen ? "border-[#2A66B7]" : "border-gray-300"
          }`}
          onClick={() => toggleDropdown(!isOpen)}
        >
          <span className="font-[500] text-[#313144] text-[0.7rem]">
            {selectedOptions.length > 0
              ? selectedOptions.join(", ")
              : t("Choose an option")}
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
          selectedOptions={selectedOptions}
          onSelect={onSelect}
        />
      </div>
    </Grid>
  );
};

const DropdownMenu = ({ isOpen, options, selectedOptions, onSelect }) => (
  <div
    className={`scrollable-car-filter absolute -z-10 w-full left-0 bg-white p-2 rounded-lg transition-all duration-500 ease-linear max-h-72 overflow-y-auto ${
      isOpen
        ? "max-h-72 opacity-100 border border-[#e5e7eb]"
        : "max-h-0 opacity-0 pointer-events-none"
    }`}
    style={{
      zIndex: 20,
    }}
  >
    <FormGroup>
      {options.map((option) => (
        <FormControlLabel
          key={option.id}
          control={
            <Checkbox
              color="success"
              checked={selectedOptions.includes(option.id)}
              onChange={() => onSelect(option)}
            />
          }
          label={
            <span className="text-[#313144] font-[500] text-[0.7rem]">
              {option.name}
            </span>
          }
        />
      ))}
    </FormGroup>
  </div>
);

const SecondSection = ({
  reset,
  carFilter,
  onEngineChange,
  onDriveTypeChange,
  onCarBrandChange,
  onBorderChange,
  initialSelections,
}) => {
  const [isOpenDropdown1, setIsOpenDropdown1] = useState(false);
  const [isOpenDropdown2, setIsOpenDropdown2] = useState(false);
  const [selectedOptions1, setSelectedOptions1] = useState(
    initialSelections?.brandIds || []
  ); // Car Brands IDs
  const [selectedOptions2, setSelectedOptions2] = useState(
    initialSelections?.borderIds || []
  ); // Cross Borders IDs
  const [selectedNames1, setSelectedNames1] = useState([]); // Car Brand Names
  const [selectedNames2, setSelectedNames2] = useState([]); // Cross Border Names
  const [checkboxState, setCheckboxState] = useState({
    ...initializeCheckboxState(initialSelections),
  });

  const carBrands = carFilter["car Brand"] || [];
  const borders = carFilter.borders || [];
  const engines = carFilter.engines || [];
  const driveTypes = carFilter.type_of_drive || {};
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;
  // Helper function to get the correct language property
  const getLocalizedText = (textObject) => {
    if (!textObject) return "";
    return textObject[currentLanguage] || textObject.en || ""; // Fallback to English if current language not available
  };
  // Initialize checkbox state based on initialSelections
  function initializeCheckboxState(selections) {
    const state = {};

    // Initialize drive types
    if (selections?.driveType) {
      selections.driveType.forEach((id) => {
        state[id] = true;
      });
    }

    // Initialize engine types
    if (selections?.engineIds) {
      selections.engineIds.forEach((id) => {
        state[id] = true;
      });
    }

    return state;
  }

  const options1 = carBrands.map((brand) => ({
    id: brand.id,
    name: brand.name,
  }));

  const options2 = borders.map((border) => ({
    id: border.id,
    name: getLocalizedText(border.name),
  }));

  const driveOptions = Object.entries(driveTypes).map(([key, value]) => ({
    id: key,
    label: value,
  }));

  const engineOptions = engines.map((engine) => ({
    id: engine.id,
    label: getLocalizedText(engine.name),
  }));

  // Initialize selected names based on initial selections
  useEffect(() => {
    if (carBrands.length > 0 && initialSelections?.brandIds) {
      const names = carBrands
        .filter((brand) => initialSelections.brandIds.includes(brand.id))
        .map((brand) => brand.name);
      setSelectedNames1(names);
    }

    if (borders.length > 0 && initialSelections?.borderIds) {
      const names = borders
        .filter((border) => initialSelections.borderIds.includes(border.id))
        .map((border) => border.name.en);
      setSelectedNames2(names);
    }
  }, [carBrands, borders, initialSelections]);

  // for reset filters
  useEffect(() => {
    if (reset) {
      setSelectedOptions1([]);
      setSelectedOptions2([]);
      setSelectedNames1([]);
      setSelectedNames2([]);
      setCheckboxState({});
    }
  }, [reset]);

  const toggleDropdown1 = (value) => {
    setIsOpenDropdown1(value);
    if (value && isOpenDropdown2) setIsOpenDropdown2(false);
  };

  const toggleDropdown2 = (value) => {
    setIsOpenDropdown2(value);
    if (value && isOpenDropdown1) setIsOpenDropdown1(false);
  };

  const handleCheckboxChange = (id, type) => {
    const newState = !checkboxState[id];
    setCheckboxState((prev) => ({ ...prev, [id]: newState }));

    if (type === "drive") {
      onDriveTypeChange(id, newState);
    } else if (type === "engine") {
      onEngineChange(id, newState);
    }
  };

  // Handle selection for Car Brands
  const handleSelect1 = (option) => {
    const isSelected = selectedOptions1.includes(option.id);

    const newSelectedOptions = isSelected
      ? selectedOptions1.filter((id) => id !== option.id)
      : [...selectedOptions1, option.id];

    const newSelectedNames = isSelected
      ? selectedNames1.filter((name) => name !== option.name)
      : [...selectedNames1, option.name];

    setSelectedOptions1(newSelectedOptions);
    setSelectedNames1(newSelectedNames);
    onCarBrandChange(option.id);
  };

  // Handle selection for Cross Borders
  const handleSelect2 = (option) => {
    const isSelected = selectedOptions2.includes(option.id);

    const newSelectedOptions = isSelected
      ? selectedOptions2.filter((id) => id !== option.id)
      : [...selectedOptions2, option.id];

    const newSelectedNames = isSelected
      ? selectedNames2.filter((name) => name !== option.name)
      : [...selectedNames2, option.name];

    setSelectedOptions2(newSelectedOptions);
    setSelectedNames2(newSelectedNames);
    onBorderChange(option.id);
  };

  const { t } = useTranslation();

  return (
    <div
      className="grid md:grid-cols-4 grid-cols-2 py-4"
      container
      style={{ gap: "2.5rem" }}
    >
      <Dropdown
        label={t("Car Brand")}
        options={options1}
        selectedOptions={selectedNames1}
        onSelect={handleSelect1}
        isOpen={isOpenDropdown1}
        toggleDropdown={toggleDropdown1}
      />
      <Dropdown
        label={t("Cross Border")}
        options={options2}
        selectedOptions={selectedNames2}
        onSelect={handleSelect2}
        isOpen={isOpenDropdown2}
        toggleDropdown={toggleDropdown2}
      />

      <FormControl component="fieldset" variant="standard">
        <FormLabel component="legend" className="leading-[1.5rem]">
          <span className="font-[700] text-[#666666]"> {t("Drive Type")}</span>
        </FormLabel>
        <FormGroup>
          {driveOptions.map((item) => (
            <FormControlLabel
              key={item.id}
              control={
                <Checkbox
                  color="success"
                  checked={checkboxState[item.id] || false}
                  onChange={() => handleCheckboxChange(item.id, "drive")}
                />
              }
              label={
                <span
                  style={{
                    color: checkboxState[item.id] ? "#333333" : "#959595",
                  }}
                  className="text-wrap text-[0.8rem] font-[400]"
                >
                  {item.label}
                </span>
              }
            />
          ))}
        </FormGroup>
      </FormControl>

      <FormControl component="fieldset" variant="standard">
        <FormLabel component="legend" className="leading-[1.5rem]">
          <span className="text-[#666666] font-[700]">{t("Engine Type")}</span>
        </FormLabel>
        <FormGroup>
          {engineOptions.map((item) => (
            <FormControlLabel
              key={item.id}
              control={
                <Checkbox
                  color="success"
                  checked={checkboxState[item.id] || false}
                  onChange={() => handleCheckboxChange(item.id, "engine")}
                />
              }
              label={
                <span
                  style={{
                    color: checkboxState[item.id] ? "#333333" : "#959595",
                  }}
                  className="text-wrap text-[0.8rem] font-[400]"
                >
                  {item.label}
                </span>
              }
            />
          ))}
        </FormGroup>
      </FormControl>
    </div>
  );
};

export default SecondSection;
