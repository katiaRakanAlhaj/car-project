import i18next from "i18next";
import { useTranslation } from "react-i18next";
import { FaCheck } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";

const rows = [
  {
    title: "Third-Party Liability",
    description: [
      "This insurance does not cover damage to the rental car, but it does cover damage to other cars in the event of an accident.",
      "A police report of the accident is required.",
    ],
  },
  {
    title: "Maximum liability (deductible)",
    description: [
      "If damage occurs, the renter pays for the damage only up to the amount of the deductible.",
      "The insurance company pays for damages in excess of the deductible.",
    ],
  },
  {
    title: "Insurance Company Covers",
    description: [
      "The insurance company covers damages to the car body resulting from a traffic accident.",
    ],
  },
  {
    title: "Damage Cover",
    description: [
      "Damage to glass, lamps, and wheels (excluding tire damage and punctures) is paid for by the insurance company.",
    ],
  },
  {
    title: "Police",
    description: ["No police/European accident report required"],
  },
];

const CarInsurancePolicy = ({ selectedCar, onClose }) => {
  const { t } = useTranslation(); // Initialize the translation hook

  const insuranceData = selectedCar?.insurance || [];

  // Function to render checkmark or close icon
  const renderCoverageIcon = (condition) => (
    <div className="flex justify-center items-center h-full">
      {condition === 1 ? (
        <div className="w-[3rem] h-[3rem] bg-[#DFF3E2] rounded-full flex justify-center items-center">
          <FaCheck className="text-primary text-[1.5rem]" />
        </div>
      ) : (
        <div className="w-[3rem] h-[3rem] bg-[#FADBDA] rounded-full flex justify-center items-center">
          <IoMdClose className="text-[#E01F19] text-[1.5rem]" />
        </div>
      )}
    </div>
  );
const isArabic = i18next.language =='ar';
  return (
    <div className="relative h-full px-10 py-6 scrollbar-hide overflow-x-auto shadow-md sm:rounded-lg">
      <div className="flex py-2 items-center border-b">
        <div className="text-[1.2rem]">
          <icon>
            {isArabic ? <MdArrowForwardIos />: <MdArrowBackIos />}
          </icon>
        </div>
        <p onClick = {onClose} className="text-[#525252] font-[700] text-[1rem] cursor-pointer">{t('Back')}</p>
      </div>
      <div className="overflow-x-auto">
        {" "}
        {/* Responsive wrapper for the table */}
        <table className="min-w-full  table-auto">
          {" "}
          {/* Use min-w-full for full width and table-auto for responsive layout */}
          <thead className="uppercase">
            <tr className="border-b">
              <th scope="col" className="px-6 py-12"></th>
              {insuranceData.map((insurance, index) => (
                <th key={index} scope="row" className="px-6 py-3 text-center">
                  <p className="text-[1rem] font-[700] text-[#525252]">
                    {insurance.insurance_type}
                  </p>
                  <p className="text-[1rem] font-[400] text-[#666666]">
                    {insurance.price === "0"
                      ? "Free of Charge"
                      : `${insurance.price} ${selectedCar.currencies}`}
                  </p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b">
                <td className="px-6 py-4 lg:w-[35%] font-medium text-gray-900 whitespace-wrap">
                  <p className="font-[700] text-justify text-[1rem] text-[#525252]">
                  {t(row.title)}
                  </p>
                  {row.description.map((descLine, descIndex) => (
                    <span
                      key={descIndex}
                      className="font-[400] text-justify   text-[1rem] text-[#666666]"
                    >
                     {t(descLine)}
                      {descIndex < row.description.length - 1 && <br />}
                    </span>
                  ))}
                </td>
                {/* Render icons for Third Party Liability row */}
                {row.title === "Third-Party Liability" &&
                  insuranceData.map((insurance, index) => (
                    <td key={index} className="px-6 py-4 text-center">
                      {renderCoverageIcon(insurance.Third_Party_Liability)}
                    </td>
                  ))}
                {/* Render Maximum Liability values */}
                {row.title === "Maximum liability (deductible)" &&
                  insuranceData.map((insurance, index) => (
                    <td key={index} className="px-6 py-4 text-center">
                      {insurance.MaximumLiability}
                    </td>
                  ))}
                {/* Render Insurance Company Covers icons */}
                {row.title === "Insurance Company Covers" &&
                  insuranceData.map((insurance, index) => (
                    <td key={index} className="px-6 py-4 text-center">
                      {renderCoverageIcon(insurance.insurance_company_covers)}
                    </td>
                  ))}
                {/* Render Damage Cover icons */}
                {row.title === "Damage Cover" &&
                  insuranceData.map((insurance, index) => (
                    <td key={index} className="px-6 py-4 text-center">
                      {renderCoverageIcon(insurance.damage_cover)}
                    </td>
                  ))}
                {/* Render For Police Cover */}
                {row.title === "Police" &&
                  insuranceData.map((insurance, index) => (
                    <td key={index} className="px-6 py-4 text-center">
                      {renderCoverageIcon(insurance.police)}
                    </td>
                  ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Button Section */}
      <div className="flex justify-center items-center mt-[2rem]">
        <button
          onClick={onClose}
          className="w-[15rem] h-[3.5rem] bg-primary flex justify-center items-center rounded-lg text-white"
        >
          {t('Understood')}
        </button>
      </div>
    </div>
  );
};

export default CarInsurancePolicy;
