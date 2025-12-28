import { useTranslation } from "react-i18next";

const CarRequirement = ({ selectedCar }) => {
  // Extract requirements directly from the selected car
  const requirements = {
    driverAge: selectedCar?.req_driver_age,
    minDrivingExperience: selectedCar?.minimum_driving_experience,
    mileageLimit: selectedCar?.mileage_limit,
  };

  const { t } = useTranslation();

  return (
    <div className="h-[100%] w-[100%] backdrop-blur-[50px] bg-[#FFFFFF] lg:rounded-lg p-5 space-y-2">
      <h1 className="text-[1.5rem] leading-[2.5rem] text-primary font-[700]">
        {t("Requirements")}
      </h1>
      <div className="w-[95%] h-[0.1rem] bg-[#333333]"></div>
      <div>
      <div className="flex justify-between">
          <p className="text-[0.8rem] leading-[1.3rem] font-[700] ml-0">
          {t("Driver’s Age")}
        </p>
        <p className="text-primary font-[400] text-[0.8rem]">
          {requirements.driverAge || "Not specified"}
        </p>
      </div>
        <div className="col-span-2 border-b-[0.5px] border-dashed border-[#666666] my-2 w-full"></div>

     <div className="flex justify-between">   <p className="text-[0.8rem] leading-[1.3rem] text-nowrap font-[700] ml-0">
          {t("Minimum Driving Experience")}
        </p>
        <p className="text-primary font-[400] text-[0.8rem]">
          {requirements.minDrivingExperience || "Not specified"}
        </p></div>
        <div className="col-span-2 border-b-[0.5px] border-dashed border-[#666666] my-2 w-full"></div>
<div className="flex justify-between">
        <p className="text-[0.8rem] leading-[1.3rem] font-[700] ml-0">
          {t("Mileage Limit")}
        </p>
        <p className="text-primary font-[400] text-[0.8rem]">
          {requirements.mileageLimit || "Not specified"}
        </p></div>
        <div className="col-span-2 border-b-[0.5px] border-dashed border-[#666666] my-2 w-full"></div>
      </div>
    </div>
  );
};

export default CarRequirement;
