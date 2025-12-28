// import i18next from "i18next";
// import React, { useState } from "react";
// import { useTranslation } from "react-i18next";
// import noCars from "../../../assets/images/no cars.svg";

// const DestinationGrid = ({ destinationData, openPopup }) => {
//   const isArabic = i18next.language === 'ar';
//   const [showFull, setShowFull] = useState({});

//   const toggleShow = (id) => {
//     setShowFull((prev) => ({
//       ...prev,
//       [id]: !prev[id],
//     }));
//   };
// const {t} = useTranslation();
//   // Check if there's an error or no data
//   if (destinationData?.status === 404) {
//     return (
//       <div className="flex flex-col justify-center items-center">
//         <img className="w-full h-[25rem]" src={noCars} />
//         <p className="text-red-600 font-[700] text-lg">
//           {destinationData?.message || t('No destinations found')}
//         </p>
//       </div>
//     );
//   }
//   // if(!destinationData?.data?.length){
//   //   return(
//   //     <p>no internet</p>
//   //   )
//   // }
//   return (
//     <div className="grid lg:grid-cols-3 gap-4">
//       {destinationData?.data?.map((destination) => {
//         let colSpan = "";
//         if (destination?.id === 1 || destination?.id === 5 || destination?.id === 8) {
//           colSpan = "lg:col-span-2";
//         }

//         return (
//           <div key={destination?.id} className={`relative ${colSpan} group`}>
//             {/* Overlay */}
//             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-70 rounded-lg transition-all duration-300 group-hover:opacity-80"></div>

//             <div
//               onClick={() => openPopup(destination)}
//               className="relative z-10 cursor-pointer flash-effect"
//             >
//               {destination.images && destination.images.length > 0 && (
//                 <>
//                   <img
//                     src={destination.images[0].image_url}
//                     alt={destination.name}
//                     className="h-[40rem] w-full object-cover relative z-10 rounded-lg cursor-pointer transition-transform duration-300 group-hover:scale-105"
//                   />
//                   <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg z-20 transition-all duration-300 group-hover:bg-opacity-30"></div>
//                 </>
//               )}

//               <div
//                 className={`absolute bottom-[3.5rem] ${isArabic ? 'right-6' : 'left-6'} z-30 lg:top-[18rem]`}
//               >
//                 <p className="text-[#FFFFFF] text-[1.8rem] leading-[2.8rem] font-[700]">
//                   {destination.name.toUpperCase()}
//                 </p>
//                 <p
//                   className={`text-[#FFFFFF] font-[400] text-[1.1rem] leading-[1.6rem] transition-all duration-300 ${
//                     showFull[destination.id] ? '' : 'line-clamp-4'
//                   }`}
//                 >
//                   {destination.description}
//                 </p>

//                 {destination.description.length > 0 && (
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation(); // Prevent click from triggering openPopup
//                       toggleShow(destination.id);
//                     }}
//                     className="text-white text-sm underline mt-1 focus:outline-none"
//                   >
//                     {showFull[destination.id]
//                       ? (isArabic ? 'عرض أقل' : t('See Less'))
//                       : (isArabic ? 'عرض المزيد' : t('See More'))}
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default DestinationGrid;
import i18next from "i18next";
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import noCars from "../../../assets/images/no cars.svg";
import { SiOpslevel } from "react-icons/si";
import ErrorMessage from "../../errorMessage";

const DestinationGrid = ({ destinationData, openPopup, error }) => {
  const isArabic = i18next.language === "ar";
  const [showFull, setShowFull] = useState({});
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { t } = useTranslation();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const toggleShow = (id) => {
    setShowFull((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
const handleRetry = ()=> {
  window.location.reload();
}
  // Check for network errors including ERR_NAME_NOT_RESOLVED
  const hasNetworkError =
    !isOnline ||
    error?.includes("ERR_NAME_NOT_RESOLVED") ||
    error?.includes("Network Error") ||
    error?.includes("Failed to fetch");

  if (hasNetworkError) {
  
      return (
      <ErrorMessage/>
      );
  }

  if (error === "No data found") {
    return (
      <div className="flex flex-col items-center justify-center">
        <img src={noCars} alt="No data found" className="w-64 h-64 mb-4" />
        <p className="text-center text-lg text-red-600 font-bold">{t("No destination found")}</p>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      {destinationData?.data?.map((destination) => {
        let colSpan = "";
        if (
          destination?.id === 1 ||
          destination?.id === 5 ||
          destination?.id === 8
        ) {
          colSpan = "lg:col-span-2";
        }

        return (
          <div key={destination?.id} className={`relative ${colSpan} group`}>
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-70 rounded-lg transition-all duration-300 group-hover:opacity-80"></div>

            <div
              onClick={() => openPopup(destination)}
              className="relative z-10 cursor-pointer flash-effect"
            >
              {destination.images && destination.images.length > 0 && (
                <>
                  <img
                    src={destination.images[0].image_url}
                    alt={destination.name}
                    className="h-[40rem] w-full object-cover relative z-10 rounded-lg cursor-pointer transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg z-20 transition-all duration-300 group-hover:bg-opacity-30"></div>
                </>
              )}

              <div
                className={`absolute bottom-[3.5rem] ${
                  isArabic ? "right-6" : "left-6"
                } z-30 lg:top-[18rem]`}
              >
                <p className="text-[#FFFFFF] text-[1.8rem] leading-[2.8rem] font-[700]">
                  {destination.name.toUpperCase()}
                </p>
                  <p
                  className={`text-[#FFFFFF] font-[400] text-[1.1rem] leading-[1.6rem] transition-all duration-300 ${
                    showFull[destination.id] ? "line-clamp-9" : "line-clamp-4"
                  }`}
                >
                  {destination.description}
                </p>

                {destination.description.length > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent click from triggering openPopup
                      toggleShow(destination.id);
                    }}
                    className="text-white text-sm underline mt-1 focus:outline-none"
                  >
                    {showFull[destination.id]
                      ? isArabic
                        ? "عرض أقل"
                        : t("See Less")
                      : isArabic
                      ? "عرض المزيد"
                      : t("See More")}
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DestinationGrid;

