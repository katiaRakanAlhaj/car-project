// import { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";

// const DropOffBooking = ({
//   showErrors,
//   selectedDropOffPlaceName,
//   dropoffDate,
//   onChange,
//   dropoffPlaceId,
//   working_hours_from, // Expected format: HH:mm:ss
//   working_hours_to,   // Expected format: HH:mm:ss
// }) => {
//   const [dropoffAddress, setDropoffAddress] = useState("");
//   const [dropoffTime, setDropoffTime] = useState("00:00"); // State for the time input
//   const [errors, setErrors] = useState({}); // State for error messages
//   const { t } = useTranslation();
//   // Load data from local storage on component mount (if needed)
//    useEffect(() => {
//      const storedAddress = localStorage.getItem("dropoffAddress");
//      const storedTime = localStorage.getItem("dropoffTime");
//      if (storedAddress) setDropoffAddress(storedAddress);
//      if (storedTime) setDropoffTime(storedTime);
//    }, []);

//    // Save data to local storage whenever it changes (if needed)
//    useEffect(() => {
//      localStorage.setItem("dropoffAddress", dropoffAddress);
//      localStorage.setItem("dropoffTime", dropoffTime);
//    }, [dropoffAddress, dropoffTime]);
//   // Convert working hours to UTC
//   const convertWorkingHoursToUTC = (localTime) => {
//     const [hours, minutes] = localTime.split(":").map(Number);
//     const localDateTime = new Date();
//     localDateTime.setHours(hours, minutes, 0, 0); // Set the local time
//     const utcHours = localDateTime.getUTCHours();
//     const utcMinutes = localDateTime.getUTCMinutes();
//     return `${String(utcHours).padStart(2, "0")}:${String(utcMinutes).padStart(2, "0")}`;
//   };

//   // Convert working hours from local to UTC
//   const utcWorkingHoursFrom = convertWorkingHoursToUTC(working_hours_from);
//   const utcWorkingHoursTo = convertWorkingHoursToUTC(working_hours_to);

//   const handleInputChange = () => {
//     const utcTime = convertToUTC(dropoffTime);
//     onChange({
//       dropoff_location_id: dropoffPlaceId,
//       dropoff_address: dropoffAddress,
//       dropoff_date: dropoffDate,
//       dropoff_time: utcTime,
//     });
//   };

//   // Function to convert local time to UTC
//   const convertToUTC = (localTime) => {
//     const [hours, minutes] = localTime.split(":").map(Number);
//     const localDateTime = new Date();
//     localDateTime.setHours(hours, minutes, 0, 0); // Set the local time
//     const utcHours = localDateTime.getUTCHours();
//     const utcMinutes = localDateTime.getUTCMinutes();
//     return `${String(utcHours).padStart(2, "0")}:${String(utcMinutes).padStart(2, "0")}`;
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
//     if (!dropoffAddress) {
//       newErrors.dropoff_address = t("This field is required.");
//     }

//     if (!isWithinWorkingHours(dropoffTime)) {
//       newErrors.dropoffTime = `${t("We are available from")} ${formatTime(
//         utcWorkingHoursFrom
//       )} ${t("to")} ${formatTime(utcWorkingHoursTo)}.`;
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0; // Return true if no errors
//   };

//   // Check if the input time is within the working hours
//   const isWithinWorkingHours = (inputTime) => {
//     const [inputHour, inputMinute] = inputTime.split(":").map(Number);
//     const [fromHour, fromMinute] = utcWorkingHoursFrom.split(":").map(Number);
//     const [toHour, toMinute] = utcWorkingHoursTo.split(":").map(Number);

//     const inputDateTime = new Date();
//     inputDateTime.setUTCHours(inputHour, inputMinute); // Use UTC for comparison

//     const startDateTime = new Date();
//     startDateTime.setUTCHours(fromHour, fromMinute); // Use UTC for comparison

//     const endDateTime = new Date();
//     endDateTime.setUTCHours(toHour, toMinute); // Use UTC for comparison

//     return inputDateTime >= startDateTime && inputDateTime <= endDateTime;
//   };

//   // Use effect to validate fields when showErrors changes
//   useEffect(() => {
//     if (showErrors) {
//       validateFields();
//     }
//   }, [showErrors]);
// // Reset errors when the component mounts
// useEffect(() => {
//   setErrors({});
// }, []);

//   const handleAddressChange = (e) => {
//     const value = e.target.value;
//     setDropoffAddress(value);

//     if (value) {
//       setErrors((prev) => ({ ...prev, dropoff_address: undefined }));
//     } else {
//       setErrors((prev) => ({ ...prev, dropoff_address: t("This field is required.") }));
//     }
    
//     handleInputChange();
//   };

//   const handleTimeChange = (e) => {
//     const newTime = e.target.value;
//     setDropoffTime(newTime);

//     handleInputChange();

//     validateFields();

//     if (isWithinWorkingHours(newTime)) {
//       setErrors((prev) => ({ ...prev, dropoffTime: undefined }));
//     } else {
//       setErrors((prev) => ({ ...prev }));
//     }
//   };

//   return (
//     <div>
//       <div className="flex justify-between mt-4 items-center">
//         <p className="text-[1rem] leading-[1.8rem] text-[#333333] font-[700]">
//           {t("Drop-off place")}
//         </p>
//         <p className="text-[0.8rem] leading-[1.3rem] font-[700]">
//           {dropoffDate}
//         </p>
//       </div>
//       <form className="max-w-lg mx-auto space-y-2">
//         <input
//           className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#333333] font-[400] rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]"
//           value={selectedDropOffPlaceName}
//           required
//         />
//         <input
//           className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#959595] font-[400] rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]"
//           placeholder={t("Please enter the drop-off address")}
//           required
//           value={dropoffAddress}
//           onChange={handleAddressChange}
//         />
//         {showErrors && errors.dropoff_address && (
//           <p className="text-red-500">{errors.dropoff_address}</p>
//         )}
//         <div>
//           <p className="text-[#333333] text-nowrap font-[400] text-[0.9rem] leading-[1.5rem]">
//             {t("Drop-off time")}
//           </p>
//           <input
//             type="time"
//             className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#959595] font-[700] rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]"
//             required
//             value={dropoffTime}
//             onChange={handleTimeChange}
//           />
//         </div>
//         {/* Show general error message for time outside of working hours */}
//         {showErrors && errors.dropoffTime && (
//           <p className="text-red-500">{errors.dropoffTime}</p>
//         )}
//       </form>
//     </div>
//   );
// };

// export default DropOffBooking;
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const DropOffBooking = ({
  showErrors,
  selectedDropOffPlaceName,
  dropoffDate,
  onChange,
  dropoffPlaceId,
  working_hours_from, // Expected format: HH:mm:ss
  working_hours_to,   // Expected format: HH:mm:ss
  timezone
}) => {
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [dropoffTime, setDropoffTime] = useState("00:00"); // State for the time input
  const [errors, setErrors] = useState({}); // State for error messages
  const { t } = useTranslation();

  // Load data from local storage on component mount (if needed)
  useEffect(() => {
    const storedAddress = localStorage.getItem("dropoffAddress");
    const storedTime = localStorage.getItem("dropoffTime");
    if (storedAddress) setDropoffAddress(storedAddress);
    if (storedTime) setDropoffTime(storedTime);
  }, []);

  // Save data to local storage whenever it changes (if needed)
  useEffect(() => {
    localStorage.setItem("dropoffAddress", dropoffAddress);
    localStorage.setItem("dropoffTime", dropoffTime);
  }, [dropoffAddress, dropoffTime]);

  // Convert working hours to UTC
  const convertWorkingHoursToUTC = (localTime) => {
    const [hours, minutes] = localTime.split(":").map(Number);
    const localDateTime = new Date();
    localDateTime.setHours(hours, minutes, 0, 0); // Set the local time
    const utcHours = localDateTime.getUTCHours();
    const utcMinutes = localDateTime.getUTCMinutes();
    return `${String(utcHours).padStart(2, "0")}:${String(utcMinutes).padStart(2, "0")}`;
  };

  // Convert working hours from local to UTC
  const utcWorkingHoursFrom = convertWorkingHoursToUTC(working_hours_from);
  const utcWorkingHoursTo = convertWorkingHoursToUTC(working_hours_to);

  const handleInputChange = () => {
    const utcTime = convertToUTC(dropoffTime);
    onChange({
      dropoff_location_id: dropoffPlaceId,
      dropoff_address: dropoffAddress,
      dropoff_date: dropoffDate,
      dropoff_time: utcTime,
    });
  };

  // Function to convert local time to UTC
  const convertToUTC = (localTime) => {
    const [hours, minutes] = localTime.split(":").map(Number);
    const localDateTime = new Date();
    localDateTime.setHours(hours, minutes, 0, 0); // Set the local time
    const utcHours = localDateTime.getUTCHours();
    const utcMinutes = localDateTime.getUTCMinutes();
    return `${String(utcHours).padStart(2, "0")}:${String(utcMinutes).padStart(2, "0")}`;
  };

  // Helper function to format time from 24-hour to 12-hour format
  const formatTime = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHour = hours % 12 || 12; // Convert hour '0' to '12'
    return `${formattedHour}:${String(minutes).padStart(2, '0')} ${period}`; // Include minutes
  };

  // Validation function
  const validateFields = () => {
    const newErrors = {};
    if (!dropoffAddress) {
      newErrors.dropoff_address = t("This field is required.");
    }

    if (!isWithinWorkingHours(dropoffTime)) {
      newErrors.dropoffTime = `${t("We are available from")} ${formatTime(
        utcWorkingHoursFrom
      )} ${t("to")} ${formatTime(utcWorkingHoursTo)}.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  // Check if the input time is within the working hours
  const isWithinWorkingHours = (inputTime) => {
    const [inputHour, inputMinute] = inputTime.split(":").map(Number);
    const [fromHour, fromMinute] = utcWorkingHoursFrom.split(":").map(Number);
    const [toHour, toMinute] = utcWorkingHoursTo.split(":").map(Number);

    const inputDateTime = new Date();
    inputDateTime.setUTCHours(inputHour, inputMinute); // Use UTC for comparison

    const startDateTime = new Date();
    startDateTime.setUTCHours(fromHour, fromMinute); // Use UTC for comparison

    const endDateTime = new Date();
    endDateTime.setUTCHours(toHour, toMinute); // Use UTC for comparison

    return inputDateTime >= startDateTime && inputDateTime <= endDateTime;
  };

  // Use effect to validate fields when showErrors changes
  useEffect(() => {
    if (showErrors) {
      validateFields();
    }
  }, [showErrors]);

  // Reset errors when the component mounts
  useEffect(() => {
    setErrors({});
  }, []);

  const handleAddressChange = (e) => {
    const value = e.target.value;
    setDropoffAddress(value);

    if (value) {
      setErrors((prev) => ({ ...prev, dropoff_address: undefined }));
    } else {
      setErrors((prev) => ({ ...prev, dropoff_address: t("This field is required.") }));
    }

    handleInputChange();
  };

  const handleTimeChange = (e) => {
    const newTime = e.target.value;
    setDropoffTime(newTime);

    // Validate the time immediately
    if (!isWithinWorkingHours(newTime)) {
      setErrors((prev) => ({
        ...prev,
        dropoffTime: `${t("We are available from")} ${formatTime(
          utcWorkingHoursFrom
        )} ${t("to")} ${formatTime(utcWorkingHoursTo)}.`,
      }));
    } else {
      // Clear the error if the time is valid
      setErrors((prev) => ({ ...prev, dropoffTime: undefined }));
    }

    handleInputChange();
  };

  return (
    <div>
      <div className="flex justify-between mt-4 items-center">
        <p className="text-[1rem] leading-[1.8rem] text-[#333333] font-[700]">
          {t("Drop-off place")}
        </p>
        <p className="text-[0.8rem] leading-[1.3rem] font-[700]">
          {dropoffDate}
        </p>
      </div>
      <form className="max-w-lg mx-auto space-y-2">
        <input
          className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#333333] font-[400] rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]"
          value={selectedDropOffPlaceName}
          required
        />
        <input
          className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#959595] font-[400] rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]"
          placeholder={t("Please enter the drop-off address")}
          required
          value={dropoffAddress}
          onChange={handleAddressChange}
        />
        {showErrors && errors.dropoff_address && (
          <p className="text-red-500">{errors.dropoff_address}</p>
        )}
        <div>
          <p className="text-[#333333] text-nowrap font-[400] text-[0.9rem] leading-[1.5rem]">
            {t("Drop-off time")}
          </p>
          <input
            type="time"
            className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#959595] font-[700] rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]"
            required
            value={dropoffTime}
            onChange={handleTimeChange}
          />
        </div>

        {/* Show general error message for time outside of working hours */}
        {errors.dropoffTime && (
          <p className="text-red-500">{errors.dropoffTime}</p>
        )}
                <p className="text-[0.8rem]">I want to display the time based on the timezone:<span className="font-[700]">{timezone}</span></p>

      </form>
    </div>
  );
};

export default DropOffBooking;