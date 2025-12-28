import React, { useState } from "react";
import CarCard from "./carCard";
import CarType from "./carType";
import HHelmet from "../../component/helmet/helmet";
import { useParams } from "react-router-dom";
import useFetchData from "../../hooks/useFetchData";
import Loader from "../../component/loader/loader";
import useLoaderScroll from "../../hooks/useLoaderScroll";
import CountryCarImageCover from "./countryCarImageCover";
import { SiOpslevel } from "react-icons/si";
import ErrorMessage from "../errorMessage";

const CountryCar = () => {
  const { countryId, cityId } = useParams();
  const [pickupPlaceId, setPickupPlaceId] = useState(null);
  const [dropoffPlaceId, setDropoffPlaceId] = useState(null);
  const [pickupDate, setPickupDate] = useState(null);

  const [dropoffDate, setDropoffDate] = useState(null);
  const [selectedInsuranceIds, setSelectedInsuranceIds] = useState([]);
  const [selectedGearBoxIds, setSelectedGearBoxIds] = useState([]);
  const [selectedEngineIds, setSelectedEngineIds] = useState([]);
  const [selectedAdditionalServicesIds, setSelectedAdditionalServicesIds] =
    useState([]);
  const [selectedDriveType, setSelectedDriveType] = useState([]); // New state for drive type
  const [selectedDepositIds, setSelectedDepositIds] = useState([]);
  const [selectedPaymentIds, setSelectedPaymentIds] = useState([]);
  const [selectedEngineDisplacement, setSelectedEngineDisplacement] = useState({
    min: null,
    max: null,
  });
  const [selectedYear, setSelectedYear] = useState(null); // New state for selected year
  const [selectedYearExperience, setSelectedYearExperience] = useState(null); // New state for selected year
  const [selectedCarBrands, setSelectedCarBrands] = useState([]); // New state for selected car brands
  const [selectedBorderIds, setSelectedBorderIds] = useState([]); // New state for selected border IDs
  const [selectedFuelConsumption, setSelectedFuelConsumption] = useState({
    min: null,
    max: null,
  }); // state for fuel
  const [minPrice, setMinPrice] = useState(null);
  const [maxPrice, setMaxPrice] = useState(null);
  const [selecteddriverAgeIds, setSelectedDriverAgeIds] = useState(null);
  const [selectedCarKindId, setSelectedCarKindId] = useState(null); // New state for selected car kind ID
  const [selectedPickupPlaceName, setSelectedPickupPlaceName] = useState("");
  const [selectedDropOffPlaceName, setSelectedDropOffPalceName] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { data: cityData, isLoading: cityDataLoading , error:cityDataError } = useFetchData(
    `countries/${countryId}/cities?key=tourism`
  );

  const apiUrl =
    `cars/filter?country_id=${countryId}&city_id=${cityId}&page=${currentPage}` +
    (pickupPlaceId
      ? `&pickup_place=${encodeURIComponent(pickupPlaceId)}`
      : "") +
    (dropoffPlaceId
      ? `&dropoff_place=${encodeURIComponent(dropoffPlaceId)}`
      : "") +
    (pickupDate ? `&pickup_date=${encodeURIComponent(pickupDate)}` : "") +
    (dropoffDate ? `&dropoff_date=${encodeURIComponent(dropoffDate)}` : "") +
    (selectedInsuranceIds.length > 0
      ? `&insurance_id[]=${selectedInsuranceIds.join("&insurance_id[]=")}`
      : "") +
    (selectedGearBoxIds.length > 0
      ? `&gear_box[]=${selectedGearBoxIds.join("&gear_box[]=")}`
      : "") +
    (selectedEngineIds.length > 0
      ? `&engine[]=${selectedEngineIds.join("&engine[]=")}`
      : "") +
    (selectedAdditionalServicesIds.length > 0
      ? `&additional_services[]=${selectedAdditionalServicesIds.join(
          "&additional_services[]="
        )}`
      : "") +
    (selectedDriveType.length > 0
      ? `&type_of_drive[]=${selectedDriveType.join("&type_of_drive[]=")}`
      : "") +
    (selectedDepositIds.length > 0
      ? `&desposit_methpd_id[]=${selectedDepositIds.join(
          "&desposit_methpd_id[]="
        )}`
      : "") +
    (selectedPaymentIds.length > 0
      ? `&when_pickup_id[]=${selectedPaymentIds.join("&when_pickup_id[]=")}`
      : "") +
    (selectedEngineDisplacement.min !== null
      ? `&min_engine_displacement=${selectedEngineDisplacement.min}`
      : "") +
    (selectedEngineDisplacement.max !== null
      ? `&max_engine_displacement=${selectedEngineDisplacement.max}`
      : "") +
    (selectedYear
      ? `&year_of_manufacture=${encodeURIComponent(selectedYear)}`
      : "") +
    (selectedYearExperience
      ? `&min_driving_experience=${encodeURIComponent(selectedYearExperience)}`
      : "") +
    (selectedCarBrands.length > 0
      ? `&brand[]=${selectedCarBrands.join("&brand[]=")}`
      : "") +
    (selectedBorderIds.length > 0
      ? `&border_id[]=${selectedBorderIds.join("&border_id[]=")}`
      : "") +
    (selectedFuelConsumption?.min !== null
      ? `&min_fuel_consumption=${selectedFuelConsumption.min}`
      : "") +
    (selectedFuelConsumption?.max !== null
      ? `&max_fuel_consumption=${selectedFuelConsumption.max}`
      : "") +
    (minPrice !== null && minPrice !== "" ? `&min_price=${minPrice}` : "") +
    (maxPrice !== null && maxPrice !== "" ? `&max_price=${maxPrice}` : "") +
    (selecteddriverAgeIds
      ? `&driver_age=${encodeURIComponent(selecteddriverAgeIds)}`
      : "") +
    (selectedCarKindId
      ? `&car_kind=${encodeURIComponent(selectedCarKindId)}`
      : ""); // Add car_kind parameter

  const { data: cityCar, isLoading: cityCarLoading , error:error } = useFetchData(apiUrl);
  const currentCity = cityData?.data?.find(
    (city) => city.id === parseInt(cityId)
  );
  const combinedLoading = cityDataLoading || cityCarLoading;

  // useLoaderScroll(cityDataLoading);
  // if (cityDataLoading) return <Loader />;
  const handleRetry = () => {
    window.location.reload();
  };
  if (cityDataError) {
    return (
    <ErrorMessage/>
    );
  }

  return (
    <div>
      <HHelmet />
      <CountryCarImageCover
        currentCity={currentCity}
        countryId={countryId}
        cityId={cityId}
        onPickupSelect={(id, name) => {
          setPickupPlaceId(id);
          setSelectedPickupPlaceName(name); // Update name when a place is selected
        }}
        onDropoffSelect={(id, name) => {
          setDropoffPlaceId(id);
          setSelectedDropOffPalceName(name);
        }}
        onPickupDateSelect={(date) => setPickupDate(date)}
        onDropoffDateSelect={(date) => setDropoffDate(date)}
        onApply={(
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
          fuelIds = { min: null, max: null }, // Default value
          minPrice,
          maxPrice,
          ageIds
        ) => {
          setSelectedInsuranceIds(insuranceIds);
          setSelectedGearBoxIds(gearBoxIds);
          setSelectedEngineIds(engineIds);
          setSelectedAdditionalServicesIds(additionalServicesIds); // Store additional services IDs
          setSelectedDriveType(driveType); // Set the selected drive type
          setSelectedDepositIds(despositIds);
          setSelectedPaymentIds(paymentIds);
          setSelectedEngineDisplacement(diplacementIds);
          setSelectedYear(yearIds);
          setSelectedYearExperience(experienceIds);
          setSelectedCarBrands(brandIds);
          setSelectedBorderIds(borderIds); // Store selected border IDs
          setSelectedFuelConsumption(fuelIds);
          setMinPrice(minPrice);
          setMaxPrice(maxPrice);
          setSelectedDriverAgeIds(ageIds);

          // Store selected border IDs
        }}
      />
      <CarType
        cityCar={cityCar}
        pickupDate={pickupDate}
        dropoffDate={dropoffDate}
        pickupPlaceId={pickupPlaceId}
        dropoffPlaceId={dropoffPlaceId}
        countryId={countryId}
        cityId={cityId}
        onCarKindSelect={(id) => setSelectedCarKindId(id)}
      />
      <CarCard
      error = {error}
        pickupDate={pickupDate}
        dropoffDate={dropoffDate}
        selectedPickupPlaceName={selectedPickupPlaceName}
        selectedDropOffPlaceName={selectedDropOffPlaceName}
        cityCar={cityCar}
        cityCarLoading={cityCarLoading}
        pickupPlaceId={pickupPlaceId}
        dropoffPlaceId={dropoffPlaceId}
        currentPage={currentPage} // Pass current page to CarCard
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default CountryCar;
