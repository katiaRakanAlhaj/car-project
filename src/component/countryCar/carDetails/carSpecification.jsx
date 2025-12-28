// import { useState } from "react";
// import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";

// import { useTranslation } from "react-i18next";
// import i18next from "i18next";
// import { mapCarSpecifications, specificationKeys } from "./carSpecificationArray";

// const SpecificationItem = ({ label, value, image }) => {
//   if (!value) {
//     return null; // Do not render if value is null or undefined
//   }
//   // Function to truncate text to 30 words

//   return (
//     <div>
//       <div className="lg:flex space-y-1 justify-between">
//         <div className="flex gap-x-3">
//           <img className="w-[1.3rem] h-[1.3rem]" src={image} alt={label} />
//           <p className="text-[0.8rem] text-nowrap text-[#333333] leading-[1.3rem] font-[700]">
//             {label}
//           </p>
//         </div>
//         <p className="text-primary font-[400] text-[0.8rem] text-wrap">
//        {value}
//         </p>
//       </div>
//       <div className="border-b-[0.5px] border-dashed border-[#666666] my-2 w-full"></div>
//     </div>
//   );
// };

// const CarSpecifications = ({ selectedCar }) => {
//   const [showSpecifications, setShowSpecifications] = useState(false);

//   // Directly map specifications from selectedCar
//   const specifications = mapCarSpecifications(selectedCar);
  
//   // Separate the first five specifications and the rest
//   const firstFiveSpecs = specificationKeys.slice(0, 9);
//   const remainingSpecs = specificationKeys.slice(9);

//   const toggleSpecifications = () => {
//     setShowSpecifications((prev) => !prev);
//   };
// const {t} = useTranslation();
// const isArabic = i18next.language == 'ar';
//   return (
//     <div className="h-auto bg-[#FFFFFF] lg:rounded-lg p-5 space-y-2 transition-transform duration-300">
//       <h1 className="text-[1.5rem] leading-[2.5rem] text-primary font-[700]">
//         {t('Specifications')}
//       </h1>
//       <div className="w-full h-[0.1rem] bg-[#1b1313]" />
      
//       {/* Car Specifications */}
//       <div className="flex flex-col gap-y-6">
//         {firstFiveSpecs.map(({ label, key, image }) => (
//           <SpecificationItem
//             key={key}
//             label={t(label)}
//             value={specifications[key]}
//             image={image}
//           />
//         ))}
//       </div>

//       {/* All Specifications Section */}
//       <div
//         className={`flex flex-col gap-y-6 transition-all duration-1000 ease-linear ${
//           showSpecifications ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
//         }`}
//       >
//         {remainingSpecs.map(({ label, key, image }) => (
//           <SpecificationItem
//             key={key}
//             label={t(label)}
//             value={specifications[key]}
//             image={image}
//           />
//         ))}
//       </div>

//       {/* Toggle Button for All Specifications */}
//       <div
//         className="flex items-center text-center justify-center cursor-pointer mt-4"
//         onClick={toggleSpecifications}
//       >
//         <div className="flex items-center gap-x-1">
//           <h1 className="text-secondary text-center font-[700] text-[0.8rem] leading-[1.3rem]">
//             {showSpecifications ? t('Hide Specifications') :t('All Specifications')}
//           </h1>
//           <span
//             className={`text-secondary text-[1rem] transform transition-transform duration-300 ${
//               showSpecifications ? "-rotate-90" : ""
//             }`}
//           >
//             {isArabic ? <IoMdArrowDropleft />:<IoMdArrowDropright />}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CarSpecifications;
import { useState } from "react";
import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";

import { useTranslation } from "react-i18next";
import i18next from "i18next";
import { mapCarSpecifications, specificationKeys } from "./carSpecificationArray";

const SpecificationItem = ({ label, value, image }) => {
  if (!value) return null;

  return (
    <div>
      <div className="flex space-y-1 justify-between">
        <div className="flex gap-x-3">
          <img className="w-[1.3rem] h-[1.3rem]" src={image} alt={label} />
          <p className="text-[0.8rem] text-nowrap text-[#333333] leading-[1.3rem] font-[700]">
            {label}
          </p>
        </div>
        <p className="text-primary font-[400] text-[0.8rem] text-wrap">
   {value}
        </p>
      </div>
      <div className="border-b-[0.5px] border-dashed border-[#666666] my-2 w-full"></div>
    </div>
  );
};

const CarSpecifications = ({ selectedCar }) => {
  const [showSpecifications, setShowSpecifications] = useState(false);
  const { t } = useTranslation();
  const isArabic = i18next.language === 'ar';

  const specifications = mapCarSpecifications(selectedCar);

  // Filter specifications to only include those with values
  const availableSpecs = specificationKeys.filter(({ key }) => specifications[key]);

  // Get first 5 available specs for initial view
  const firstFiveSpecs = availableSpecs.slice(0, 5);
  // Remaining specs (if any)
  const remainingSpecs = availableSpecs.slice(5);

  const toggleSpecifications = () => {
    setShowSpecifications((prev) => !prev);
  };

return (
  <div className="h-auto bg-[#FFFFFF] lg:rounded-lg p-5 space-y-2 lg:mt-[-1rem] mt-[0rem] transition-transform duration-300">
    <h1 className="text-[1.5rem] leading-[2.5rem] text-primary font-[700]">
      {t('Specifications')}
    </h1>
    <div className="w-full h-[0.1rem] bg-[#1b1313]" />

    {/* ✅ Mobile: show all specs */}
    <div className="flex flex-col gap-y-6 lg:hidden">
      {availableSpecs.map(({ label, key, image }) => (
        <SpecificationItem
          key={key}
          label={t(label)}
          value={specifications[key]}
          image={image}
        />
      ))}
    </div>

    {/* ✅ Desktop: show sliced with toggle */}
    <div className="hidden lg:flex lg:flex-col gap-y-6">
      {firstFiveSpecs.map(({ label, key, image }) => (
        <SpecificationItem
          key={key}
          label={t(label)}
          value={specifications[key]}
          image={image}
        />
      ))}

      {remainingSpecs.length > 0 && (
        <div
          className={`flex flex-col gap-y-6 transition-all duration-1000 ease-linear ${
            showSpecifications ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          {remainingSpecs.map(({ label, key, image }) => (
            <SpecificationItem
              key={key}
              label={t(label)}
              value={specifications[key]}
              image={image}
            />
          ))}
        </div>
      )}

      {remainingSpecs.length > 0 && (
        <div
          className="flex items-center text-center justify-center cursor-pointer mt-4"
          onClick={toggleSpecifications}
        >
          <div className="flex items-center gap-x-1">
            <h1 className="text-secondary text-center font-[700] text-[0.8rem] leading-[1.3rem]">
              {showSpecifications ? t('Hide Specifications') : t('All Specifications')}
            </h1>
            <span
              className={`text-secondary text-[1rem] transform transition-transform duration-300 ${
                showSpecifications ? "-rotate-90" : ""
              }`}
            >
              {isArabic ? <IoMdArrowDropleft /> : <IoMdArrowDropright />}
            </span>
          </div>
        </div>
      )}
    </div>
  </div>
);

};

export default CarSpecifications;
