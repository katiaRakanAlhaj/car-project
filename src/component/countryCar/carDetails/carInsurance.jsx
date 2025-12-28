import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const CarInsurance = ({
  onCostSubmit,
  selectedCar,
  onInsuranceSelect,
  onPolicyClick,
}) => {
  const [selectedInsurance, setSelectedInsurance] = useState();
  // Access the insurance directly from the selectedCar
  const insurances = selectedCar?.insurance || [];
  
  // Set default insurance to the first active insurance on mount
  useEffect(() => {
    const firstActiveIndex = insurances.findIndex(
      (insurance) => insurance.is_active
    );
    if (firstActiveIndex !== -1) {
      setSelectedInsurance(firstActiveIndex);
      onInsuranceSelect(insurances[firstActiveIndex].id); // Send insurance ID to parent
    }
  }, [selectedCar, insurances]); // Run effect when selectedCar or insurances change

  const handleInsuranceClick = (index) => {
    // Only set selected insurance if the insurance is active
    if (insurances[index]?.is_active) {
      setSelectedInsurance(index);
      onInsuranceSelect(insurances[index].id); // Send insurance ID to parent
      // Call onCostSubmit after the state is updated
      setTimeout(() => {
        onCostSubmit();
      }, 0);
    }
  };

  const { t } = useTranslation();

  return (
    <div className="h-[100%] w-[100%] backdrop-blur-[50px] bg-[#FFFFFF] lg:rounded-lg p-5 space-y-2">
      <h1 className="text-[1.5rem] leading-[2.5rem] text-primary font-[700]">
        {t("Insurance")}
      </h1>
      {insurances.length === 0 ? (
        <p className="text-gray-500">
          {t("No insurance options available for this car.")}
        </p>
      ) : (
        insurances.map((insurance, index) => (
          <div
            key={insurance.id}
            className={`w-[100%] h-[100%] rounded-lg border ${
              insurance.is_active ? "border-primary" : "border-[#959595]"
            }`}
            style={{
              background:
                selectedInsurance === index && insurance.is_active
                  ? "linear-gradient(90deg, #006FD6 0%, #003A70 100%)"
                  : "white",
              cursor: insurance.is_active ? "pointer" : "not-allowed", // Change cursor based on active state
            }}
            onClick={() => handleInsuranceClick(index)}
          >
            <div className="flex justify-between items-center p-2 cursor-pointer">
              <div className="flex justify-between">
                <div>
                  <p
                    className={`font-[700] text-[1rem] leading-[1.5rem] ${
                      selectedInsurance === index
                        ? "text-white"
                        : "text-[#525252]"
                    }`}
                  >
                    {insurance.insurance_type}
                  </p>
                  <p
                    className={`font-[400] text-[0.7rem] ${
                      selectedInsurance === index
                        ? "text-white"
                        : "text-[#666666]"
                    }`}
                  >
                    {insurance.coverage_details}
                  </p>
                </div>
                <p
                  className={`font-[400] text-nowrap text-[0.7rem] ${
                    selectedInsurance === index
                      ? "text-white "
                      : "text-[#666666]"
                  }`}
                >
                  {insurance.price === "0.00" ? t('Free') : `${insurance.price} ${selectedCar.currencies}`}
                </p>
              </div>
              <div>
                <p
                  className={`font-[700] text-[0.8rem] leading-[1.3rem] ${
                    selectedInsurance === index ? "text-white" : "text-primary"
                  }`}
                >
                </p>
              </div>
            </div>
          </div>
        ))
      )}
      <div
        onClick={onPolicyClick}
        className="lg:w-[100%] h-[4rem] rounded-lg bg-[white] border border-primary 
        -lg flex items-center px-[0.5rem] text-primary cursor-pointer"
      >
        {t("Comparison of Insurance Policies")}
      </div>
    </div>
  );
};

export default CarInsurance;