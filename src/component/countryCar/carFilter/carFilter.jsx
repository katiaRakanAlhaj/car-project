import React, { useRef, useState } from "react";
import useFetchData from "../../../hooks/useFetchData";
import FifthSection from "./fifthSection";
import FirstSection from "./firstSection";
import FourthSection from "./fourthSection";
import SecondSection from "./secondSection";
import ThirdSection from "./thirdSection";
import { useTranslation } from "react-i18next";

const CarFilter = ({ onApply, countryId, initialSelections }) => {
  const { data: carFilter } = useFetchData(
    `cars/filters?country_id=${countryId}`
  );
  // Initialize state with initialSelections
  const [selectedInsuranceIds, setSelectedInsuranceIds] = useState(
    initialSelections.insuranceIds || []
  );
  const [selectedGearBoxIds, setSelectedGearBoxIds] = useState(
    initialSelections.gearBoxIds || []
  );
  const [selectedEngineIds, setSelectedEngineIds] = useState(
    initialSelections.engineIds || []
  );
  const [selectedAdditionalServicesIds, setSelectedAdditionalServicesIds] =
    useState(initialSelections.additionalServicesIds || []);
  const [selectedDriveType, setSelectedDriveType] = useState(
    initialSelections.driveType || []
  );
  const [selectedDepositIds, setSelectedDepositIds] = useState(
    initialSelections.despositIds || []
  );
  const [selectedPaymentIds, setSelectedPaymentIds] = useState(
    initialSelections.paymentIds || []
  );
  const [selectedEngineDisplacement, setSelectedEngineDisplacement] = useState(
    initialSelections.diplacementIds || { min: null, max: null }
  );
  const [selectedYear, setSelectedYear] = useState(
    initialSelections.yearIds || null
  );
  const [selectedYearExperience, setSelectedYearExperience] = useState(
    initialSelections.experienceIds || null
  );
  const [selectedCarBrands, setSelectedCarBrands] = useState(
    initialSelections.brandIds || []
  );
  const [selectedBorderIds, setSelectedBorderIds] = useState(
    initialSelections.borderIds || []
  );
  const [selectedFuelConsumption, setSelectedFuelConsumption] = useState(
    initialSelections.fuelIds || { min: null, max: null }
  );
  const [minPrice, setMinPrice] = useState(initialSelections.minPrice || null);
  const [maxPrice, setMaxPrice] = useState(initialSelections.maxPrice || null);
  const [selecteddriverAgeIds, setSelectedDriverAgeIds] = useState(
    initialSelections.ageIds || null
  );
  const [resetFiltersFlag, setResetFiltersFlag] = useState(false);
  const handleDriverAgeChange = (selecteddriverAgeIds) => {
    setSelectedDriverAgeIds(selecteddriverAgeIds);
  };
  const handlePriceChange = (min, max) => {
    setMinPrice(min);
    setMaxPrice(max);
  };
  const handleInsuranceChange = (id, isChecked) => {
    setSelectedInsuranceIds((prev) => {
      if (isChecked) {
        return [...prev, id];
      } else {
        return prev.filter((insuranceId) => insuranceId !== id);
      }
    });
  };

  const handleGearBoxChange = (id, isChecked) => {
    setSelectedGearBoxIds((prev) => {
      if (isChecked) {
        return [...prev, id];
      } else {
        return prev.filter((gearBoxId) => gearBoxId !== id);
      }
    });
  };

  const handleEngineChange = (id, isChecked) => {
    setSelectedEngineIds((prev) => {
      if (isChecked) {
        return [...prev, id];
      } else {
        return prev.filter((engineId) => engineId !== id);
      }
    });
  };
  const handleAdditionalServicesChange = (id, isChecked) => {
    setSelectedAdditionalServicesIds((prev) => {
      if (isChecked) {
        return [...prev, id];
      } else {
        return prev.filter((serviceId) => serviceId !== id);
      }
    });
  };
  const handleDepositChange = (id, isChecked) => {
    setSelectedDepositIds((prev) => {
      if (isChecked) {
        return [...prev, id];
      } else {
        return prev.filter((despositId) => despositId !== id);
      }
    });
  };
  const handlePaymentChange = (id, isChecked) => {
    setSelectedPaymentIds((prev) => {
      if (isChecked) {
        return [...prev, id];
      } else {
        return prev.filter((paymentId) => paymentId !== id);
      }
    });
  };
  const handleYearSelect = (selectedYear) => {
    setSelectedYear(selectedYear);
  };
  const handleMinDrivingExperienceSelect = (selectedYearExperience) => {
    setSelectedYearExperience(selectedYearExperience);
  };
  const handleCarBrandChange = (brand) => {
    setSelectedCarBrands((prevSelected) =>
      prevSelected.includes(brand)
        ? prevSelected.filter((item) => item !== brand)
        : [...prevSelected, brand]
    );
  };
  const handleBorderChange = (borderId) => {
    setSelectedBorderIds((prevSelected) =>
      prevSelected.includes(borderId)
        ? prevSelected.filter((id) => id !== borderId)
        : [...prevSelected, borderId]
    );
  };

  const handleApply = () => {
    const fuelIds = {
      min: selectedFuelConsumption.min,
      max: selectedFuelConsumption.max,
    };
    console.log("Selected Insurance IDs:", selectedInsuranceIds);
    console.log("Selected Gear Box IDs:", selectedGearBoxIds);
    console.log("Selected Engine IDs:", selectedEngineIds);
    console.log("Selected servies IDs:", selectedAdditionalServicesIds);
    console.log("Selected Drive Type:", selectedDriveType); // Log the selected drive type
    console.log("Selected deposit Ids:", selectedDepositIds); // Log the selected drive type
    console.log("Selected diplacemnt Ids:", selectedEngineDisplacement); // Log the selected drive type
    console.log("Selected diplacemnt Ids:", selectedEngineDisplacement); // Log the selected drive type

    onApply(
      selectedInsuranceIds,
      selectedGearBoxIds,
      selectedEngineIds,
      selectedAdditionalServicesIds,
      selectedDriveType,
      selectedDepositIds,
      selectedPaymentIds,
      selectedEngineDisplacement,
      selectedYear,
      selectedYearExperience,
      selectedCarBrands,
      selectedBorderIds,
      fuelIds,
      minPrice,
      maxPrice,
      selecteddriverAgeIds
    );
  };
  const handleDriveTypeChange = (id, isChecked) => {
    setSelectedDriveType((prev) => {
      if (isChecked) {
        return [...prev, id];
      } else {
        return prev.filter((driveTypeId) => driveTypeId !== id);
      }
    });
  };
  const handleEngineDisplacementChange = (
    minEngineDisplacement,
    maxEngineDisplacement
  ) => {
    setSelectedEngineDisplacement({
      min: minEngineDisplacement,
      max: maxEngineDisplacement,
    });
  };
  const handleFuelDisplacementChange = (minFuel, maxFuel) => {
    setSelectedFuelConsumption({ min: minFuel, max: maxFuel });
  };
  // this for reset filter
  const resetFilters = () => {
    setResetFiltersFlag(true);
    setSelectedInsuranceIds([]);
    setSelectedGearBoxIds([]);
    setSelectedEngineIds([]);
    setSelectedAdditionalServicesIds([]);
    setSelectedDriveType([]);
    setSelectedDepositIds([]);
    setSelectedPaymentIds([]);
    setSelectedEngineDisplacement({ min: null, max: null });
    setSelectedYear(null);
    setSelectedYearExperience(null);
    setSelectedCarBrands([]);
    setSelectedBorderIds([]);
    setSelectedFuelConsumption({ min: null, max: null });
    setMinPrice(null);
    setMaxPrice(null);
    setSelectedDriverAgeIds(null);

    // Log the API URL after reset
    console.log(`API URL after reset: cars/filters?country_id=${countryId}`);
    onApply(
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      { min: null, max: null },
      null,
      null,
      [],
      [],
      { min: null, max: null },
      null,
      null,
      null
    );
    setTimeout(() => setResetFiltersFlag(false), 0);
  };
  const { t } = useTranslation();
  return (
    <div>
      <FirstSection
        reset={resetFiltersFlag}
        carFilter={carFilter}
        onInsuranceChange={handleInsuranceChange}
        onGearBoxChange={handleGearBoxChange}
        onDepositChange={handleDepositChange}
        onPaymentChange={handlePaymentChange}
        initialSelections={{
          gearBoxIds: selectedGearBoxIds,
          insuranceIds: selectedInsuranceIds,
          despositIds: selectedDepositIds,
          paymentIds: selectedPaymentIds,
        }}
      />
      <SecondSection
        reset={resetFiltersFlag}
        carFilter={carFilter}
        onEngineChange={handleEngineChange}
        onDriveTypeChange={handleDriveTypeChange}
        onCarBrandChange={handleCarBrandChange}
        onBorderChange={handleBorderChange}
        initialSelections={{
          brandIds: selectedCarBrands,
          borderIds: selectedBorderIds,
          driveType: selectedDriveType,
          engineIds: selectedEngineIds,
        }}
      />
      <ThirdSection
        reset={resetFiltersFlag}
        carFilter={carFilter}
          onEngineDisplacementChange={(min, max) => {
          setSelectedEngineDisplacement({ min, max });
        }}
        onYearChange={handleYearSelect}
        onFuelChange={handleFuelDisplacementChange}
        onPriceChange={handlePriceChange}
        initialSelections={{
          yearIds: selectedYear,
          fuelIds: selectedFuelConsumption,
          diplacementIds: selectedEngineDisplacement,
          minPrice: minPrice,
          maxPrice: maxPrice,
        }}
        // Pass the function here
      />
      <FourthSection
        reset={resetFiltersFlag}
        carFilter={carFilter}
        onExperienceYearChange={handleMinDrivingExperienceSelect}
        onDriverAgeChange={handleDriverAgeChange}
        initialSelections={{
          ageIds: selecteddriverAgeIds,
          experienceIds: selectedYearExperience,
        }}
      />
      <FifthSection
        reset={resetFiltersFlag}
        carFilter={carFilter}
        onAdditionalServicesChange={handleAdditionalServicesChange}
        initialSelections={selectedAdditionalServicesIds}
      />

      <div className="flex justify-between">
        <button
          onClick={resetFilters}
          className="w-[10rem] h-[2.5rem] rounded-lg bg-[#56C568] text-[#FFFFFF] font-[700] text-center text-[1rem]"
        >
          {t("Reset filter")}
        </button>
        <button
          className="w-[10rem] h-[2.5rem] rounded-lg bg-[#56C568] text-[#FFFFFF] font-[700] text-center text-[1rem]"
          onClick={handleApply}
        >
          {t("Apply")}
        </button>
      </div>
    </div>
  );
};

export default CarFilter;
