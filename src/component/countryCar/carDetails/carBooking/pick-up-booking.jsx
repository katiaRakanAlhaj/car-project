// import { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";

// const PickUpBooking = ({
//   selectedPickupPlaceName,
//   pickupPlaceId,
//   pickupDate,
//   onChange,
//   showErrors,
//   working_hours_from,
//   working_hours_to
// }) => {
//   const [pickupAddress, setPickupAddress] = useState("");
//   const [pickupTime, setPickupTime] = useState("00:00"); // State for the time input
//   const [errors, setErrors] = useState({}); // State for error messages
//   const { t } = useTranslation();

//   // Load data from local storage on component mount (if needed)
//   useEffect(() => {
//     const storedAddress = localStorage.getItem("pickupAddress");
//     const storedTime = localStorage.getItem("pickupTime");
//     if (storedAddress) setPickupAddress(storedAddress);
//     if (storedTime) setPickupTime(storedTime);
//   }, []);

//   // Save data to local storage whenever it changes (if needed)
//   useEffect(() => {
//     localStorage.setItem("pickupAddress", pickupAddress);
//     localStorage.setItem("pickupTime", pickupTime);
//   }, [pickupAddress, pickupTime]);

//   const handleInputChange = () => {
//     // Convert local time to UTC
//     const utcTime = convertToUTC(pickupTime);
//     onChange({
//       pickup_location_id: pickupPlaceId,
//       pickup_address: pickupAddress,
//       pickup_date: pickupDate,
//       pickup_time: utcTime, // Send the UTC time
//     });
//   };

//   // Function to convert local time to UTC
//   const convertToUTC = (localTime) => {
//     const [hours, minutes] = localTime.split(':').map(Number);
//     const localDateTime = new Date();
//     localDateTime.setHours(hours, minutes, 0, 0); // Set the local time
//     // Convert to UTC
//     const utcHours = localDateTime.getUTCHours();
//     const utcMinutes = localDateTime.getUTCMinutes();
//     // Format to "HH:MM"
//     return `${String(utcHours).padStart(2, '0')}:${String(utcMinutes).padStart(2, '0')}`;
//   };

//   // Helper function to format time from 24-hour to 12-hour format
//   const formatTime = (time) => {
//     const [hours, minutes] = time.split(':').map(Number);
//     const period = hours >= 12 ? 'PM' : 'AM';
//     const formattedHour = hours % 12 || 12; // Convert hour '0' to '12'
//     return `${formattedHour}:${String(minutes).padStart(2, '0')} ${period}`; // Include minutes
//   };

//   // Validation function
//   const validateFields = () => {
//     const newErrors = {};
//     if (!pickupAddress) newErrors.pickup_address = t('This field is required.');
//     if (!isWithinWorkingHours(pickupTime)) {
//       newErrors.pickupTime = `${t('We are available from')} ${formatTime(working_hours_from)} ${t('to')} ${formatTime(working_hours_to)}.`;
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0; // Return true if no errors
//   };

//   // Check if the input time is within the working hours
//   const isWithinWorkingHours = (inputTime) => {
//     const [inputHour, inputMinute] = inputTime.split(':').map(Number);
//     const [fromHour, fromMinute] = working_hours_from.split(':').map(Number);
//     const [toHour, toMinute] = working_hours_to.split(':').map(Number);
//     // Create Date objects for comparison
//     const inputDateTime = new Date();
//     inputDateTime.setHours(inputHour, inputMinute);
//     const startDateTime = new Date();
//     startDateTime.setHours(fromHour, fromMinute);
//     const endDateTime = new Date();
//     endDateTime.setHours(toHour, toMinute);
//     return inputDateTime >= startDateTime && inputDateTime <= endDateTime;
//   };

//   // Use effect to validate fields when showErrors changes
//   useEffect(() => {
//     if (showErrors) {
//       validateFields();
//     } else {
//       // Reset errors when not showing errors
//       setErrors({});
//     }
//   }, [showErrors]);

//   // Reset errors when the component mounts
//   useEffect(() => {
//     setErrors({});
//   }, []);

//   // Function for address
//   const handleAddressChange = (e) => {
//     const value = e.target.value;
//     setPickupAddress(value);
//     // Validate fields immediately after changing address
//     if (value) {
//       // If there's a value, clear the error message
//       setErrors((prev) => ({ ...prev, pickup_address: undefined }));
//     } else {
//       // If the field is empty, validate and set error message
//       const newErrors = { ...errors };
//       if (!value) {
//         newErrors.pickup_address = t('This field is required.');
//       }
//       setErrors(newErrors);
//     }
//     handleInputChange(); // Update parent component with new value
//   };

//   // Function for pick up time
//   const handleTimeChange = (e) => {
//     setPickupTime(e.target.value);
//     // Validate immediately after changing time
//     validateFields();
//     // Only clear error message if the new time is valid
//     if (isWithinWorkingHours(e.target.value)) {
//       setErrors((prev) => ({ ...prev, pickupTime: undefined }));
//     } else {
//       // Keep the error message if it's invalid
//       setErrors((prev) => ({ ...prev }));
//     }
//     handleInputChange(); // Call this to update parent component with new value
//   };

//   return (
//     <div>
//       <div className="flex justify-between items-center">
//         <p className="text-[1rem] leading-[1.8rem] text-[#333333] font-[700]">
//           {t('Pick-up place')}
//         </p>
//         <p className="text-[0.8rem] leading-[1.3rem] font-[700]">
//           {pickupDate}
//         </p>
//       </div>
//       <form className="max-w-lg mx-auto space-y-2">
//         <input
//           className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#333333] font-[400] rounded-lg w-[100%] p-2.5 text-[0.8rem] leading-[1.5rem]"
//           value={selectedPickupPlaceName}
//           required
//         />
//         <input
//           className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#959595] font-[400] rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]"
//           placeholder={t('Please enter the pick-up address')}
//           value={pickupAddress}
//           onChange={handleAddressChange}
//         />
//         {showErrors && errors.pickup_address && (
//           <p className="text-red-500">{errors.pickup_address}</p>
//         )}
//         <label htmlFor="time" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//           {t('Pick-up time')}
//         </label>
//         <div className="flex">
//           <input
//             type="time"
//             id="time"
//             className="rounded-none rounded-l-lg bg-gray-50 border text-gray-900 leading-none focus:ring-blue-500 focus:border-blue-500 block flex-1 w-full text-sm border-gray-300 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
//             min="09:00"
//             max="18:00"
//             value={pickupTime}
//             onChange={handleTimeChange}
//             required
//           />
//           <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-s-0 border-s-0 border-gray-300 rounded-e-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
//             <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
//               <path fillRule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z" clipRule="evenodd"/>
//             </svg>
//           </span>
//         </div>
//         {/* Show general error message for time outside of working hours */}
//         {showErrors && errors.pickupTime && (
//           <p className="text-red-500">{errors.pickupTime}</p>
//         )}
//       </form>
//     </div>
//   );
// };

// export default PickUpBooking;
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const PickUpBooking = ({
  selectedPickupPlaceName,
  pickupPlaceId,
  pickupDate,
  onChange,
  showErrors,
  working_hours_from,
  working_hours_to,
  timezone
}) => {
  const [pickupAddress, setPickupAddress] = useState("");
  const [pickupTime, setPickupTime] = useState("00:00");
  const [errors, setErrors] = useState({});
  const { t } = useTranslation();

  // Load data from local storage
  useEffect(() => {
    const storedAddress = localStorage.getItem("pickupAddress");
    const storedTime = localStorage.getItem("pickupTime");
    if (storedAddress) setPickupAddress(storedAddress);
    if (storedTime) setPickupTime(storedTime);
  }, []);

  // Save data to local storage
  useEffect(() => {
    localStorage.setItem("pickupAddress", pickupAddress);
    localStorage.setItem("pickupTime", pickupTime);
  }, [pickupAddress, pickupTime]);

  const handleInputChange = () => {
    // Format time to H:i (hours:minutes)
    const formattedTime = formatTo24Hour(pickupTime);
    onChange({
      pickup_location_id: pickupPlaceId,
      pickup_address: pickupAddress,
      pickup_date: pickupDate,
      pickup_time: formatTo24Hour(pickupTime), // Send in H:i format
    });
  };

  // Function to format time to 24-hour format (H:i)
  const formatTo24Hour = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  };

  // Helper function to format time for display (12-hour format)
  const formatTimeForDisplay = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHour = hours % 12 || 12;
    return `${formattedHour}:${String(minutes).padStart(2, '0')} ${period}`;
  };

  // Validation function
  const validateFields = () => {
    const newErrors = {};
    if (!pickupAddress) newErrors.pickup_address = t('This field is required.');
    if (!isWithinWorkingHours(pickupTime)) {
      newErrors.pickupTime = `${t('We are available from')} ${formatTimeForDisplay(working_hours_from)} ${t('to')} ${formatTimeForDisplay(working_hours_to)}.`;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Check if time is within working hours
  const isWithinWorkingHours = (inputTime) => {
    const [inputHour, inputMinute] = inputTime.split(':').map(Number);
    const [fromHour, fromMinute] = working_hours_from.split(':').map(Number);
    const [toHour, toMinute] = working_hours_to.split(':').map(Number);
    
    const inputDateTime = new Date();
    inputDateTime.setHours(inputHour, inputMinute);
    const startDateTime = new Date();
    startDateTime.setHours(fromHour, fromMinute);
    const endDateTime = new Date();
    endDateTime.setHours(toHour, toMinute);
    
    return inputDateTime >= startDateTime && inputDateTime <= endDateTime;
  };

  // Validate fields when showErrors changes
  useEffect(() => {
    if (showErrors) {
      validateFields();
    } else {
      setErrors({});
    }
  }, [showErrors]);

  // Handle address change
  const handleAddressChange = (e) => {
    const value = e.target.value;
    setPickupAddress(value);
    if (value) {
      setErrors(prev => ({ ...prev, pickup_address: undefined }));
    } else {
      setErrors(prev => ({ ...prev, pickup_address: t('This field is required.') }));
    }
    handleInputChange();
  };

  // Handle time change
  const handleTimeChange = (e) => {
    const newTime = e.target.value;
    setPickupTime(newTime);

    if (!isWithinWorkingHours(newTime)) {
      setErrors(prev => ({
        ...prev,
        pickupTime: `${t('We are available from')} ${formatTimeForDisplay(working_hours_from)} ${t('to')} ${formatTimeForDisplay(working_hours_to)}.`
      }));
    } else {
      setErrors(prev => ({ ...prev, pickupTime: undefined }));
    }

    handleInputChange();
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <p className="text-[1rem] leading-[1.8rem] text-[#333333] font-[700]">
          {t('Pick-up place')}
        </p>
        <p className="text-[0.8rem] leading-[1.3rem] font-[700]">
          {pickupDate}
        </p>
      </div>
      <form className="max-w-lg mx-auto space-y-2">
        <input
          className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#333333] font-[400] rounded-lg w-[100%] p-2.5 text-[0.8rem] leading-[1.5rem]"
          value={selectedPickupPlaceName}
          required
        />
        <input
          className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#959595] font-[400] rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]"
          placeholder={t('Please enter the pick-up address')}
          value={pickupAddress}
          onChange={handleAddressChange}
        />
        {showErrors && errors.pickup_address && (
          <p className="text-red-500">{errors.pickup_address}</p>
        )}
        <label htmlFor="time" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          {t('Pick-up time')}
        </label>
        <div className="flex">
          <input
            type="time"
            id="time"
            className="rounded-none rounded-l-lg bg-gray-50 border text-gray-900 leading-none focus:ring-blue-500 focus:border-blue-500 block flex-1 w-full text-sm border-gray-300 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            min="09:00"
            max="18:00"
            value={pickupTime}
            onChange={handleTimeChange}
            required
          />
          <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-s-0 border-s-0 border-gray-300 rounded-e-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z" clipRule="evenodd"/>
            </svg>
          </span>
        </div>
        {errors.pickupTime && (
          <p className="text-red-500">{errors.pickupTime}</p>
        )}
        <p className="text-[0.8rem]">
          Pickup time (H:i format): 
          <span className="font-[700] ml-2">
            {formatTo24Hour(pickupTime)}
          </span>
        </p>
        <p className="text-[0.8rem]">
          Timezone: <span className="font-[700]">{timezone}</span>
        </p>
      </form>
    </div>
  );
};

export default PickUpBooking;