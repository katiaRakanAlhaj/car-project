// import { useState, useEffect, useRef } from "react";
// import CarBookButton from "../carPrice/carBookButton";
// import CarPrice from "../carPrice/carPrice";
// import CarImage from "./carImage";
// import CarInsurance from "./carInsurance";
// import CarRequirement from "./carRequirement";
// import CarServices from "./carServices";
// import CarSpecifications from "./carSpecification";
// import DriverDetails from "./carBooking/driverDetails";
// import useSubmitData from "../../../hooks/useSubmitData";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import CarInsurancePolicy from "./carInsurancePolicy";
// import { useTranslation } from "react-i18next";
// import TermsCondition from "./carBooking/termsCondition";
// import PrivacyPolicy from "./carBooking/privacyPolicy";
// import { IoMdClose } from "react-icons/io";
// import car from "../../../assets/images/car icon.png";
// import booking from "../../../assets/images/booking.png";
// import close from "../../../assets/images/close-circle.png";
// const Popup = ({
//   onClose,
//   selectedCar,
//   selectedPickupPlaceName,
//   selectedDropOffPlaceName,
//   pickupDate,
//   dropoffDate,
//   pickupPlaceId,
//   dropoffPlaceId,
//   duration,
//   totalCost,
//   ownerPercentage,
//   webPercentage,
//   onCostSubmit,
//   selectedInsuranceId,
//   selectedInsuranceType,
//   onInsuranceSelect,
//   additionalServices,
//   onServicesChange,
// }) => {
//   const [showTermsPopup, setShowTermsPopup] = useState(false);
//   const [showPolicyPopup, setShowPolicyPopup] = useState(false);
//   const [showPaymentPopup, setShowPaymentPopup] = useState(false);
//   const [showBookingPopups, setShowBookingPopups] = useState(false);
//   const [showCarDetails, setShowCarDetails] = useState(true);
//   const [bookingData, setBookingData] = useState({});
//   const [showPolicy, setShowPolicy] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [showErrorMessages, setShowErrorMessages] = useState(false);
//   const [recaptchaToken, setRecaptchaToken] = useState("");
//   const [isRecaptchaLoaded, setIsRecaptchaLoaded] = useState(false);
//   const [isBooked, setIsBooked] = useState(false);
//   const [handleSubmit, loading, success, isErr, err, sendStat] =
//     useSubmitData();
//   const [showErrors, setShowErrors] = useState(false);
//   const working_hours_from = selectedCar.working_hours_from;
//   const working_hours_to = selectedCar.working_hours_to;
//   const timezone = selectedCar.city_timezone;
//   const popupRef = useRef(null); // Create a ref for the popup

//   const { t } = useTranslation();
//   // Load reCAPTCHA script
//   useEffect(() => {
//     const loadRecaptcha = () => {
//       if (document.getElementById("recaptcha-script")) return;

//       const script = document.createElement("script");
//       script.id = "recaptcha-script";
//       script.src = `https://www.google.com/recaptcha/api.js?render=6LdzfjYrAAAAAOCnacbC0I3PW56gtJtJ55VdtYie`;
//       script.async = true;
//       script.defer = true;
//       script.onload = () => {
//         setIsRecaptchaLoaded(true);
//         console.log("reCAPTCHA loaded");
//       };
//       document.body.appendChild(script);
//     };

//     loadRecaptcha();

//     return () => {
//       const script = document.getElementById("recaptcha-script");
//       if (script) document.body.removeChild(script);
//     };
//   }, []);

//   // Get reCAPTCHA token
//   const getRecaptchaToken = async () => {
//     if (!window.grecaptcha) {
//       console.error("reCAPTCHA not loaded");
//       return "";
//     }

//     try {
//       const token = await window.grecaptcha.execute(
//         "6LdzfjYrAAAAAOCnacbC0I3PW56gtJtJ55VdtYie",
//         { action: "submit" }
//       );
//       return token;
//     } catch (error) {
//       console.error("reCAPTCHA error:", error);
//       return "";
//     }
//   };

//   // PickUpBooking state and handlers
//   const [pickupAddress, setPickupAddress] = useState("");
//   const [pickupTime, setPickupTime] = useState("");
//   const [dropoffAddress, setDropoffAddress] = useState("");
//   const [dropoffTime, setDropoffTime] = useState("");
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     if (selectedCar && selectedCar.is_booked === 1) {
//       setIsBooked(true);
//     } else {
//       setIsBooked(false);
//     }
//   }, [selectedCar]);

//   const clearDriverDetails = () => {
//     localStorage.removeItem("name");
//     localStorage.removeItem("birthdate");
//     localStorage.removeItem("email");
//     localStorage.removeItem("phone_number");
//     localStorage.removeItem("comments");
//     localStorage.removeItem("whatsapp");
//     localStorage.removeItem("telegram");
//     localStorage.removeItem("accept_terms");
//     localStorage.removeItem("read_privacy_policy");
//     setBookingData({});
//   };

//   const clearPickupAnddropOffDetails = () => {
//     localStorage.removeItem("pickupAddress");
//     localStorage.removeItem("pickupTime");
//     localStorage.removeItem("dropoffAddress");
//     localStorage.removeItem("dropoffTime");
//   };

//   // Load data from local storage
//   useEffect(() => {
//     const storedPickupAddress = localStorage.getItem("pickupAddress");
//     const storedPickupTime = localStorage.getItem("pickupTime");
//     const storedDropoffAddress = localStorage.getItem("dropoffAddress");
//     const storedDropoffTime = localStorage.getItem("dropoffTime");

//     if (storedPickupAddress) setPickupAddress(storedPickupAddress);
//     if (storedPickupTime) setPickupTime(storedPickupTime);
//     if (storedDropoffAddress) setDropoffAddress(storedDropoffAddress);
//     if (storedDropoffTime) setDropoffTime(storedDropoffTime);
//   }, []);

//   // Save data to local storage
//   useEffect(() => {
//     localStorage.setItem("pickupAddress", pickupAddress);
//     localStorage.setItem("pickupTime", pickupTime);
//     localStorage.setItem("dropoffAddress", dropoffAddress);
//     localStorage.setItem("dropoffTime", dropoffTime);
//   }, [pickupAddress, pickupTime, dropoffAddress, dropoffTime]);

//   const formatTo24Hour = (time) => {
//     const [hours, minutes] = time.split(":").map(Number);
//     return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
//       2,
//       "0"
//     )}`;
//   };
//   const formatTimeForDisplay = (time) => {
//     const [hours, minutes] = time.split(":").map(Number);
//     const period = hours >= 12 ? "PM" : "AM";
//     const formattedHour = hours % 12 || 12;
//     return `${formattedHour}:${String(minutes).padStart(2, "0")} ${period}`;
//   };

//   const isWithinWorkingHours = (inputTime) => {
//     const [inputHour, inputMinute] = inputTime.split(":").map(Number);
//     const [fromHour, fromMinute] = working_hours_from.split(":").map(Number);
//     const [toHour, toMinute] = working_hours_to.split(":").map(Number);

//     const inputDateTime = new Date();
//     inputDateTime.setHours(inputHour, inputMinute);
//     const startDateTime = new Date();
//     startDateTime.setHours(fromHour, fromMinute);
//     const endDateTime = new Date();
//     endDateTime.setHours(toHour, toMinute);

//     return inputDateTime >= startDateTime && inputDateTime <= endDateTime;
//   };

//   const validateFields = () => {
//     const newErrors = {};

//     // Validate pickup address
//     if (!pickupAddress.trim()) {
//       newErrors.pickup_address = t("This field is required.");
//     }

//     // Validate dropoff address
//     if (!dropoffAddress.trim()) {
//       newErrors.dropoff_address = t("This field is required.");
//     }

//     // Time validations...
//     if (!isWithinWorkingHours(pickupTime)) {
//       newErrors.pickupTime = `${t(
//         "We are available from"
//       )} ${formatTimeForDisplay(working_hours_from)} ${t(
//         "to"
//       )} ${formatTimeForDisplay(working_hours_to)}.`;
//     }

//     if (!isWithinWorkingHours(dropoffTime)) {
//       newErrors.dropoffTime = `${t(
//         "We are available from"
//       )} ${formatTimeForDisplay(working_hours_from)} ${t(
//         "to"
//       )} ${formatTimeForDisplay(working_hours_to)}.`;
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };
//   const handlePickupAddressChange = (e) => {
//     const value = e.target.value;
//     setPickupAddress(value);

//     if (value) {
//       setErrors((prev) => ({ ...prev, pickup_address: undefined }));
//     } else {
//       setErrors((prev) => ({
//         ...prev,
//         pickup_address: t("This field is required."),
//       }));
//     }
//     updateBookingData();
//   };

//   const handlePickupTimeChange = (e) => {
//     const newTime = e.target.value;
//     setPickupTime(newTime);

//     if (!isWithinWorkingHours(newTime)) {
//       setErrors((prev) => ({
//         ...prev,
//         pickupTime: `${t("We are available from")} ${formatTimeForDisplay(
//           working_hours_from
//         )} ${t("to")} ${formatTimeForDisplay(working_hours_to)}.`,
//       }));
//     } else {
//       setErrors((prev) => ({ ...prev, pickupTime: undefined }));
//     }
//     updateBookingData();
//   };

//   const handleDropoffAddressChange = (e) => {
//     const value = e.target.value;
//     setDropoffAddress(value);
//     if (value) {
//       setErrors((prev) => ({ ...prev, dropoff_address: undefined }));
//     } else {
//       setErrors((prev) => ({
//         ...prev,
//         dropoff_address: t("This field is required."),
//       }));
//     }
//     updateBookingData();
//   };

//   const handleDropoffTimeChange = (e) => {
//     const newTime = e.target.value;
//     setDropoffTime(newTime);

//     if (!isWithinWorkingHours(newTime)) {
//       setErrors((prev) => ({
//         ...prev,
//         dropoffTime: `${t("We are available from")} ${formatTimeForDisplay(
//           working_hours_from
//         )} ${t("to")} ${formatTimeForDisplay(working_hours_to)}.`,
//       }));
//     } else {
//       setErrors((prev) => ({ ...prev, dropoffTime: undefined }));
//     }
//     updateBookingData();
//   };

//   const updateBookingData = () => {
//     setBookingData((prev) => ({
//       ...prev,
//       pickupData: {
//         pickup_location_id: pickupPlaceId,
//         pickup_address: pickupAddress,
//         pickup_date: pickupDate,
//         pickup_time: formatTo24Hour(pickupTime),
//       },
//       dropoffData: {
//         dropoff_location_id: dropoffPlaceId,
//         dropoff_address: dropoffAddress,
//         dropoff_date: dropoffDate,
//         dropoff_time: formatTo24Hour(dropoffTime),
//       },
//     }));
//   };

//   useEffect(() => {
//     if (showErrors) {
//       validateFields();
//     } else {
//       setErrors({});
//     }
//   }, [showErrors]);

//   useEffect(() => {
//     updateBookingData();
//   }, [pickupAddress, pickupTime, dropoffAddress, dropoffTime]);

//   const handlePaymentSubmit = async () => {
//     setShowErrorMessages(true);
//     setIsSubmitted(true);
//     // First validate all fields
//     const isValid = validateFields();
//     if (!isValid) {
//       return; // Don't proceed if validation fails
//     }
//     if (!isRecaptchaLoaded) {
//       setRecaptchaError(t("جاري تحميل نظام التحقق، يرجى الانتظار"));
//       return;
//     }
//     // Get reCAPTCHA token first
//     const token = await getRecaptchaToken();
//     console.log("reCAPTCHA Token:", token); // Debugging log

//     setRecaptchaToken(token);

//     if (!token) {
//       toast.error(t("Please complete the reCAPTCHA verification"));
//       return;
//     }

//     if (!bookingData.driverDetails?.name) return;
//     if (!bookingData.driverDetails?.email) return;

//     const birthDateObj = new Date(bookingData.driverDetails?.birthdate);
//     const today = new Date();
//     let age = today.getFullYear() - birthDateObj.getFullYear();
//     const monthDifference = today.getMonth() - birthDateObj.getMonth();
//     if (
//       monthDifference < 0 ||
//       (monthDifference === 0 && today.getDate() < birthDateObj.getDate())
//     ) {
//       age--;
//     }
//     const [minAge, maxAge] = selectedCar?.req_driver_age.split("_").map(Number);
//     console.log("minAge", minAge, "maxAge", maxAge);
//     if (age < minAge || age > maxAge) {
//       const errorMessage = `${t(
//         "Driver's age should be between"
//       )} ${minAge} ${t("and")} ${maxAge}.`;
//       toast.error(errorMessage);
//       return;
//     }

//     if (!bookingData.driverDetails?.birthdate) return;
//     if (!bookingData?.driverDetails?.phone_number) return;
//     if (!bookingData?.driverDetails?.accept_terms) return;
//     if (!pickupAddress) return;
//     if (!dropoffAddress) return;

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(bookingData.driverDetails?.email)) {
//       toast.error(t("Please enter a valid email address"));
//       return;
//     }

//     const payload = {
//       pickup_date: pickupDate,
//       pickup_time: formatTo24Hour(pickupTime),
//       dropoff_date: dropoffDate,
//       dropoff_time: formatTo24Hour(dropoffTime),
//       car_id: selectedCar.id,
//       additional_services: additionalServices
//         .filter((service) => service.isChecked)
//         .map((service) => {
//           const serviceObject = { id: service.id };
//           if (service.quantity > 0) {
//             serviceObject.quantity = service.quantity;
//           }
//           return serviceObject;
//         }),
//       insurance_id: selectedInsuranceId,
//       pickup_location_id: pickupPlaceId,
//       dropoff_location_id: dropoffPlaceId,
//       pickup_address: pickupAddress,
//       dropoff_address: dropoffAddress,
//       name: bookingData.driverDetails?.name,
//       phone_number: bookingData.driverDetails?.phone_number,
//       whatsapp: bookingData.driverDetails?.whatsapp,
//       telegram: bookingData.driverDetails?.telegram,
//       birthdate: bookingData.driverDetails?.birthdate,
//       email: bookingData.driverDetails?.email,
//       comments: bookingData.driverDetails?.comments,
//       accept_terms: bookingData.driverDetails?.accept_terms,
//       read_privacy_policy: bookingData.driverDetails?.read_privacy_policy,
//       "g-recaptcha-response": token, // Add the reCAPTCHA token to the payload
//     };

//     try {
//       const response = await handleSubmit("bookings", payload);
//       if (response) {
//         toast.success("The car is booked successfully!");
//         clearDriverDetails();
//         clearPickupAnddropOffDetails();
//         setBookingData({});
//         setTimeout(() => {
//           window.location.reload();
//         }, 2000);
//         window.open(response.payment_url, "_blank"); // Open in a new tab/window
//       }
//     } catch (error) {
//       console.error("Failed to submit:", error);
//       toast.error("Failed to send data.");
//     }
//   };

//   const handlePaymentClick = () => {
//     setShowPaymentPopup(true);
//     setShowBookingPopups(false);
//     setShowCarDetails(false);
//   };

//   const handleBookingClick = () => {
//     setShowBookingPopups(true);
//     setShowPaymentPopup(false);
//     setShowCarDetails(false);
//   };

//   const handleCarClick = () => {
//     setShowCarDetails(true);
//     setShowPaymentPopup(false);
//     setShowBookingPopups(false);
//   };
//   const bookingFormRef = useRef(null); // Add this ref

//   const handleButtonClick = () => {
//     if (showCarDetails) {
//       handleBookingClick();
//        setTimeout(() => {
//         if (bookingFormRef.current) {
//           bookingFormRef.current.scrollIntoView({
//             behavior: 'smooth',
//             block: 'start'
//           });
//         }
//       }, 50);
//     } else if (showBookingPopups) {
//       handlePaymentClick();
//     }
//   };

//   const handleBookingChange = (data) => {
//     setBookingData((prevData) => ({
//       ...prevData,
//       driverDetails: { ...prevData.driverDetails, ...data.driverDetails },
//     }));
//   };

//   const openTermsPopup = () => {
//     setShowTermsPopup(true);
//   };

//   const closeTermsPopup = () => {
//     setShowTermsPopup(false);
//   };

//   const openPolicyPopup = () => {
//     setShowPolicyPopup(true);
//   };

//   const closePolicyPopup = () => {
//     setShowPolicyPopup(false);
//   };

//   const handlePolicyClose = () => {
//     setShowPolicy(false);
//   };

//   const handlePolicyClick = () => {
//     setShowPolicy(!showPolicy);
//   };
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (popupRef.current && !popupRef.current.contains(event.target)) {
//         handleClose(); // Call the close function
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside); // Cleanup
//     };
//   }, []);
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (popupRef.current && !popupRef.current.contains(event.target)) {
//         handleClose(); // Call the close function
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside); // Cleanup
//     };
//   }, []);
//   const handleClose = () => {
//     document.body.style.overflow = "auto";

//     clearDriverDetails();
//     clearPickupAnddropOffDetails();
//     onClose();
//   };

//   const areRequiredFieldsFilled = () => {
//     return (
//       bookingData.driverDetails?.name &&
//       bookingData.driverDetails?.birthdate &&
//       bookingData.driverDetails?.email &&
//       bookingData.driverDetails?.phone_number &&
//       bookingData.driverDetails?.accept_terms &&
//       bookingData.driverDetails?.read_privacy_policy &&
//       pickupAddress &&
//       dropoffAddress &&
//       pickupTime &&
//       dropoffTime
//     );
//   };
//   useEffect(() => {
//     // Disable body scroll when popup mounts
//     document.body.style.overflow = "hidden";

//     // Re-enable body scroll when popup unmounts
//     return () => {
//       document.body.style.overflow = "auto";
//     };
//   }, []);

//   return (
//     <div className="container mx-auto">
//       <ToastContainer />
//       <div className="flex">
//         <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-start z-50">
//           <div
//             ref={popupRef}
//             className="md:w-[70%] mt-[1rem] max-sm:w-[100%] max-h-screen flex flex-col"
//           >
//             <div className="bg-[#FFFFFF] h-[4rem] justify-center flex backdrop-blur-[50px] rounded-t-lg shadow-xl items-center">
//               <div
//                 className={`w-[50%] rounded-tl-md flex justify-center items-center lg:h-full h-[3rem] ${
//                   showCarDetails
//                     ? "text-white bg-secondary font-[700] "
//                     : "text-[#666666] bg-[#D4D4D4] font-[200]"
//                 } lg:text-[1.5rem] md:text-[1.5rem] text-[1rem] leading-[2rem] cursor-pointer`}
//                 onClick={handleCarClick}
//               >
//                 <div className="flex items-center gap-x-2">
//                   <img
//                     style={{
//                       filter: showCarDetails
//                         ? "none"
//                         : "brightness(0) saturate(100%) invert(39%) sepia(0%) saturate(1223%) hue-rotate(178deg) brightness(93%) contrast(83%)",
//                     }}
//                     className="w-[1rem] h-[1rem]"
//                     src={car}
//                   />
//                   <p> {t("Car")}</p>
//                 </div>
//               </div>
//               {/* <div
//                 style={{
//                   background: showBookingPopups
//                     ? "linear-gradient(-90deg, #3DB73D 0%, #BCBCBC 100%)"
//                     : "linear-gradient(90deg, #3DB73D 0%, #BCBCBC 100%)",
//                 }}
//                 className="w-[100%] h-[0.1rem] bg-white mt-2"
//               ></div> */}
//               <div
//                 className={`lg:text-[1.5rem] md:text-[1.5rem] text-[1rem] rounded-tr-md h-full flex items-center justify-center w-[50%]  leading-[2rem] ${
//                   showBookingPopups
//                     ? "bg-secondary text-white font-[700]"
//                     : "text-[#666666] bg-[#D4D4D4] font-[200]"
//                 } cursor-pointer`}
//                 onClick={handleBookingClick}
//               >
//                 <div className="flex items-center gap-x-2">
//                   <img
//                     className={`lg:w-[1.5rem] lg:h-[1.5rem] md:w-[1.5rem] md:h-[1.5rem] w-[1rem] h-[1rem] ${
//                       showBookingPopups ? "filter brightness-0 invert" : ""
//                     }`}
//                     src={booking}
//                   />

//                   <p> {t("Booking")}</p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex-grow overflow-y-auto scrollbar-hide relative">
//               {showPolicy && (
//                 <div className="absolute top-2 w-full h-full bg-white z-10">
//                   <CarInsurancePolicy
//                     onClose={handlePolicyClose}
//                     selectedCar={selectedCar}
//                   />
//                 </div>
//               )}
//               {showTermsPopup && (
//                 <div className="absolute top-2 w-full h-full bg-white z-10">
//                   <TermsCondition onClose={closeTermsPopup} addMargin={false} />
//                 </div>
//               )}
//               {showPolicyPopup && (
//                 <div className="absolute top-2 w-full h-full bg-white z-10">
//                   <PrivacyPolicy onClose={closePolicyPopup} addMargin={false} />
//                 </div>
//               )}
//               {showCarDetails && (
//                 <div className="grid md:grid-cols-1 gap-x-4 lg:grid-cols-2">
//                   <div className="h-auto lg:h-[calc(100vh-50px)] overflow-y-auto scrollbar-hide lg:pt-2 lg:rounded-lg shadow-lg">
//                     <div className="flex flex-col lg:space-y-4">
//                       <CarSpecifications selectedCar={selectedCar} />
//                       <CarRequirement selectedCar={selectedCar} />
//                       <CarImage cityCar={selectedCar} />
//                       <CarInsurance
//                         onCostSubmit={onCostSubmit}
//                         selectedCar={selectedCar}
//                         onInsuranceSelect={onInsuranceSelect}
//                         onPolicyClick={handlePolicyClick}
//                       />
//                       <div>
//                         <CarServices
//                           onCostSubmit={onCostSubmit}
//                           selectedCar={selectedCar}
//                           onServicesChange={onServicesChange}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                   <div className="h-auto lg:h-[calc(100vh-50px)] overflow-y-auto scrollbar-hide lg:pt-2 lg:rounded-lg shadow-lg">
//                     <div className="flex flex-col space-y-4">
//                       <CarPrice
//                         isBooked={isBooked}
//                         selectedInsurance={selectedInsuranceType}
//                         selectedCar={selectedCar}
//                         duration={duration}
//                         totalCost={totalCost}
//                         ownerPercentage={ownerPercentage}
//                         webPercentage={webPercentage}
//                         pickupDate={pickupDate}
//                         dropoffDate={dropoffDate}
//                       />
//                       <div className="">
//                         <CarBookButton
//                           onClick={handleButtonClick}
//                           buttonText={t("Continue")}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {showBookingPopups && (
//                 <div  ref={bookingFormRef} className="grid lg:grid-cols-2 md:grid-cols-1 gap-x-4">
//                   <div className="h-auto lg:h-[calc(100vh-50px)] overflow-y-auto scrollbar-hide lg:pt-2 lg:rounded-lg shadow-lg">
//                     <div  className="flex flex-col lg:space-y-2">
//                       {/* Pick-up Booking Section */}
//                       <div className="w-full bg-white lg:rounded-lg py-2 px-4">
//                         <div>
//                           <div className="flex justify-between items-center">
//                             <div className="flex">
//                               <p className="block px-2 text-sm font-medium text-gray-900">
//                                 {t("Pick-up place")}
//                               </p>
//                               <div className="text-red-600">*</div>
//                             </div>
//                             <p className="text-[0.8rem] leading-[1.3rem] font-[700]">
//                               {pickupDate}
//                             </p>
//                           </div>
//                           <form className="max-w-lg mx-auto space-y-2">
//                             <div className="flex">
//                               <input
//                                 className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#333333] font-[400] lg:rounded-lg w-[100%] p-2.5 text-[0.8rem] leading-[1.5rem]"
//                                 value={selectedPickupPlaceName}
//                                 required
//                               />
//                             </div>
//                             <div className="flex">
//                               <input
//                                 className={`border ${
//                                   errors.pickup_address
//                                     ? "border-red-500"
//                                     : "border-[#BDBDBD]"
//                                 } focus:outline-none placeholder:text-[#959595] font-[400] lg:rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]`}
//                                 placeholder={t(
//                                   "Please enter the pick-up address"
//                                 )}
//                                 value={pickupAddress}
//                                 onChange={handlePickupAddressChange}
//                               />
//                             </div>
//                             {errors.pickup_address && (
//                               <p className="text-red-500 text-sm mt-1">
//                                 {errors.pickup_address}
//                               </p>
//                             )}

//                             <div className="flex gap-x-1">
//                               <label
//                                 htmlFor="pickup-time"
//                                 className="block text-sm font-medium text-gray-900"
//                               >
//                                 {t("Pick-up time")}
//                               </label>
//                               <div className="text-red-600">*</div>
//                             </div>
//                             <div className="flex">
//                               <input
//                                 type="time"
//                                 id="pickup-time"
//                                 className={`rounded-none rounded-l-lg bg-gray-50 border ${
//                                   errors.pickupTime
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                                 } text-gray-900 leading-none focus:ring-blue-500 focus:border-blue-500 block flex-1 w-full text-sm p-2.5 `}
//                                 min="09:00"
//                                 max="18:00"
//                                 value={pickupTime}
//                                 onChange={handlePickupTimeChange}
//                                 required
//                               />
//                               <span
//                                 className={`inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border ${
//                                   errors.pickupTime
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                                 } rounded-s-0 border-s-0 rounded-e-md`}
//                               >
//                                 <svg
//                                   className="w-4 h-4 text-gray-500"
//                                   aria-hidden="true"
//                                   xmlns="http://www.w3.org/2000/svg"
//                                   fill="currentColor"
//                                   viewBox="0 0 24 24"
//                                 >
//                                   <path
//                                     fillRule="evenodd"
//                                     d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z"
//                                     clipRule="evenodd"
//                                   />
//                                 </svg>
//                               </span>
//                             </div>
//                             {errors.pickupTime && (
//                               <p className="text-red-500">
//                                 {errors.pickupTime}
//                               </p>
//                             )}
//                             <p className="text-[0.8rem]">
//                               Timezone:{" "}
//                               <span className="font-[700]">{timezone}</span>
//                             </p>
//                           </form>
//                         </div>

//                         {/* Drop-off Booking Section */}
//                         <div>
//                           <div className="flex justify-between items-center">
//                             <div className="flex">
//                               <p className="block mt-2 px-2 text-sm font-medium text-gray-900 ">
//                                 {t("Drop-off place")}
//                               </p>
//                               <div className="text-red-600  mt-2 ">*</div>
//                             </div>
//                             <p className="text-[0.8rem] leading-[1.3rem] font-[700]">
//                               {dropoffDate}
//                             </p>
//                           </div>
//                           <form className="max-w-lg mx-auto space-y-2">
//                             <div className="flex">
//                               <input
//                                 className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#333333] font-[400] lg:rounded-lg w-[100%] p-2.5 text-[0.8rem] leading-[1.5rem]"
//                                 value={selectedDropOffPlaceName}
//                                 required
//                               />
//                             </div>
//                             <div className="flex">
//                               <input
//                                 className={`border ${
//                                   errors.dropoff_address
//                                     ? "border-red-500"
//                                     : "border-[#BDBDBD]"
//                                 } focus:outline-none placeholder:text-[#959595] font-[400] lg:rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]`}
//                                 placeholder={t(
//                                   "Please enter the pick-up address"
//                                 )}
//                                 value={dropoffAddress}
//                                 onChange={handleDropoffAddressChange}
//                               />
//                             </div>
//                             {errors.dropoff_address && (
//                               <p className="text-red-500 text-sm mt-1">
//                                 {errors.dropoff_address}
//                               </p>
//                             )}

//                             <div className="flex gap-x-1">
//                               <label
//                                 htmlFor="dropoff-time"
//                                 className="block mt-2 text-sm font-medium text-gray-900 "
//                               >
//                                 {t("Drop-off time")}
//                               </label>
//                               <div className="text-red-600 mt-1">*</div>
//                             </div>
//                             <div className="flex">
//                               <input
//                                 type="time"
//                                 id="dropoff-time"
//                                 className={`rounded-none rounded-l-lg bg-gray-50 border ${
//                                   errors.dropoffTime
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                                 } text-gray-900 leading-none focus:ring-blue-500 focus:border-blue-500 block flex-1 w-full text-sm p-2.5 `}
//                                 min="09:00"
//                                 max="18:00"
//                                 value={dropoffTime}
//                                 onChange={handleDropoffTimeChange}
//                                 required
//                               />
//                               <span
//                                 className={`inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border ${
//                                   errors.dropoffTime
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                                 } rounded-s-0 border-s-0 rounded-e-md`}
//                               >
//                                 <svg
//                                   className="w-4 h-4 text-gray-500 "
//                                   aria-hidden="true"
//                                   xmlns="http://www.w3.org/2000/svg"
//                                   fill="currentColor"
//                                   viewBox="0 0 24 24"
//                                 >
//                                   <path
//                                     fillRule="evenodd"
//                                     d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z"
//                                     clipRule="evenodd"
//                                   />
//                                 </svg>
//                               </span>
//                             </div>
//                             {errors.dropoffTime && (
//                               <p className="text-red-500">
//                                 {errors.dropoffTime}
//                               </p>
//                             )}
//                             <p className="text-[0.8rem]">
//                               Timezone:{" "}
//                               <span className="font-[700]">{timezone}</span>
//                             </p>
//                           </form>
//                         </div>
//                       </div>
//                       <div className="lg:mb-9">
//                         <DriverDetails
//                           openTermsPopup={openTermsPopup}
//                           openPolicyPopup={openPolicyPopup}
//                           showErrors={showErrorMessages}
//                           onChange={handleBookingChange}
//                           selectedCar={selectedCar}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                   <div className="h-auto lg:h-[calc(100vh-50px)] overflow-y-auto scrollbar-hide lg:pt-2 lg:rounded-lg shadow-lg">
//                     <div className="flex flex-col space-y-4">
//                       <CarPrice
//                         selectedInsurance={selectedInsuranceType}
//                         selectedCar={selectedCar}
//                         duration={duration}
//                         totalCost={totalCost}
//                         ownerPercentage={ownerPercentage}
//                         webPercentage={webPercentage}
//                         pickupDate={pickupDate}
//                         dropoffDate={dropoffDate}
//                       />
//                       <div>
//                         <CarBookButton
//                           onClick={handlePaymentSubmit}
//                           buttonText={t("Pay Now")}
//                           // disabled={!areRequiredFieldsFilled()}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//         <div>
//           <div
//             onClick={handleClose}
//             className="text-[white] fixed lg:top-7 md:top-4 lg:right-48 md:right-16 right-0 top-0 cursor-pointer text-5xl z-50"
//           >
//             <img className="lg:w-[2.5rem] lg:h-[2.5rem] w-[1.5rem] h-[1.5rem]" src={close} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Popup;
import { useState, useEffect, useRef } from "react";
import CarBookButton from "../carPrice/carBookButton";
import CarPrice from "../carPrice/carPrice";
import CarImage from "./carImage";
import CarInsurance from "./carInsurance";
import CarRequirement from "./carRequirement";
import CarServices from "./carServices";
import CarSpecifications from "./carSpecification";
import DriverDetails from "./carBooking/driverDetails";
import useSubmitData from "../../../hooks/useSubmitData";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CarInsurancePolicy from "./carInsurancePolicy";
import { useTranslation } from "react-i18next";
import TermsCondition from "./carBooking/termsCondition";
import PrivacyPolicy from "./carBooking/privacyPolicy";
import { IoMdClose } from "react-icons/io";
import car from "../../../assets/images/car icon.png";
import booking from "../../../assets/images/booking.png";
import close from "../../../assets/images/close-circle.png";
import MapComponent from "../../googleMap";
const Popup = ({
  onClose,
  selectedCar,
  selectedPickupPlaceName,
  selectedDropOffPlaceName,
  pickupDate,
  dropoffDate,
  pickupPlaceId,
  dropoffPlaceId,
  duration,
  totalCost,
  ownerPercentage,
  webPercentage,
  onCostSubmit,
  selectedInsuranceId,
  selectedInsuranceType,
  onInsuranceSelect,
  additionalServices,
  onServicesChange,
}) => {
  const [showTermsPopup, setShowTermsPopup] = useState(false);
  const [showPolicyPopup, setShowPolicyPopup] = useState(false);
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);
  const [showBookingPopups, setShowBookingPopups] = useState(false);
  const [showCarDetails, setShowCarDetails] = useState(true);
  const [bookingData, setBookingData] = useState({});
  const [showPolicy, setShowPolicy] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showErrorMessages, setShowErrorMessages] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [isRecaptchaLoaded, setIsRecaptchaLoaded] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [handleSubmit, loading, success, isErr, err, sendStat] =
    useSubmitData();
  const [showErrors, setShowErrors] = useState(false);
  const working_hours_from = selectedCar.working_hours_from;
  const working_hours_to = selectedCar.working_hours_to;
  const timezone = selectedCar.city_timezone;
  const popupRef = useRef(null); // Create a ref for the popup

  const { t } = useTranslation();
  const contentRef = useRef(null);
  // Load reCAPTCHA script
  useEffect(() => {
    const loadRecaptcha = () => {
      if (document.getElementById("recaptcha-script")) return;

      const script = document.createElement("script");
      script.id = "recaptcha-script";
      script.src = `https://www.google.com/recaptcha/api.js?render=6LdzfjYrAAAAAOCnacbC0I3PW56gtJtJ55VdtYie`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        setIsRecaptchaLoaded(true);
        console.log("reCAPTCHA loaded");
      };
      document.body.appendChild(script);
    };

    loadRecaptcha();

    return () => {
      const script = document.getElementById("recaptcha-script");
      if (script) document.body.removeChild(script);
    };
  }, []);

  // Get reCAPTCHA token
  const getRecaptchaToken = async () => {
    if (!window.grecaptcha) {
      console.error("reCAPTCHA not loaded");
      return "";
    }

    try {
      const token = await window.grecaptcha.execute(
        "6LdzfjYrAAAAAOCnacbC0I3PW56gtJtJ55VdtYie",
        { action: "submit" }
      );
      return token;
    } catch (error) {
      console.error("reCAPTCHA error:", error);
      return "";
    }
  };

  // PickUpBooking state and handlers
  const [pickupAddress, setPickupAddress] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [dropoffTime, setDropoffTime] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedCar && selectedCar.is_booked === 1) {
      setIsBooked(true);
    } else {
      setIsBooked(false);
    }
  }, [selectedCar]);

  const clearDriverDetails = () => {
    localStorage.removeItem("name");
    localStorage.removeItem("birthdate");
    localStorage.removeItem("email");
    localStorage.removeItem("phone_number");
    localStorage.removeItem("comments");
    localStorage.removeItem("whatsapp");
    localStorage.removeItem("telegram");
    localStorage.removeItem("accept_terms");
    localStorage.removeItem("read_privacy_policy");
    setBookingData({});
  };

  const clearPickupAnddropOffDetails = () => {
    localStorage.removeItem("pickupAddress");
    localStorage.removeItem("pickupTime");
    localStorage.removeItem("dropoffAddress");
    localStorage.removeItem("dropoffTime");
  };

  // Load data from local storage
  useEffect(() => {
    const storedPickupAddress = localStorage.getItem("pickupAddress");
    const storedPickupTime = localStorage.getItem("pickupTime");
    const storedDropoffAddress = localStorage.getItem("dropoffAddress");
    const storedDropoffTime = localStorage.getItem("dropoffTime");

    if (storedPickupAddress) setPickupAddress(storedPickupAddress);
    if (storedPickupTime) setPickupTime(storedPickupTime);
    if (storedDropoffAddress) setDropoffAddress(storedDropoffAddress);
    if (storedDropoffTime) setDropoffTime(storedDropoffTime);
  }, []);

  // Save data to local storage
  useEffect(() => {
    localStorage.setItem("pickupAddress", pickupAddress);
    localStorage.setItem("pickupTime", pickupTime);
    localStorage.setItem("dropoffAddress", dropoffAddress);
    localStorage.setItem("dropoffTime", dropoffTime);
  }, [pickupAddress, pickupTime, dropoffAddress, dropoffTime]);

  const formatTo24Hour = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}`;
  };
  const formatTimeForDisplay = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHour = hours % 12 || 12;
    return `${formattedHour}:${String(minutes).padStart(2, "0")} ${period}`;
  };

  const isWithinWorkingHours = (inputTime) => {
    const [inputHour, inputMinute] = inputTime.split(":").map(Number);
    const [fromHour, fromMinute] = working_hours_from.split(":").map(Number);
    const [toHour, toMinute] = working_hours_to.split(":").map(Number);

    const inputDateTime = new Date();
    inputDateTime.setHours(inputHour, inputMinute);
    const startDateTime = new Date();
    startDateTime.setHours(fromHour, fromMinute);
    const endDateTime = new Date();
    endDateTime.setHours(toHour, toMinute);

    return inputDateTime >= startDateTime && inputDateTime <= endDateTime;
  };

  const validateFields = () => {
    const newErrors = {};

    // Validate pickup address
    if (!pickupAddress.trim()) {
      newErrors.pickup_address = t("This field is required.");
    }

    // Validate dropoff address
    if (!dropoffAddress.trim()) {
      newErrors.dropoff_address = t("This field is required.");
    }

    // Time validations...
    if (!isWithinWorkingHours(pickupTime)) {
      newErrors.pickupTime = `${t(
        "We are available from"
      )} ${formatTimeForDisplay(working_hours_from)} ${t(
        "to"
      )} ${formatTimeForDisplay(working_hours_to)}.`;
    }

    if (!isWithinWorkingHours(dropoffTime)) {
      newErrors.dropoffTime = `${t(
        "We are available from"
      )} ${formatTimeForDisplay(working_hours_from)} ${t(
        "to"
      )} ${formatTimeForDisplay(working_hours_to)}.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handlePickupAddressChange = (e) => {
    const value = e.target.value;
    setPickupAddress(value);

    if (value) {
      setErrors((prev) => ({ ...prev, pickup_address: undefined }));
    } else {
      setErrors((prev) => ({
        ...prev,
        pickup_address: t("This field is required."),
      }));
    }
    updateBookingData();
  };

  const handlePickupTimeChange = (e) => {
    const newTime = e.target.value;
    setPickupTime(newTime);

    if (!isWithinWorkingHours(newTime)) {
      setErrors((prev) => ({
        ...prev,
        pickupTime: `${t("We are available from")} ${formatTimeForDisplay(
          working_hours_from
        )} ${t("to")} ${formatTimeForDisplay(working_hours_to)}.`,
      }));
    } else {
      setErrors((prev) => ({ ...prev, pickupTime: undefined }));
    }
    updateBookingData();
  };

  const handleDropoffAddressChange = (e) => {
    const value = e.target.value;
    setDropoffAddress(value);
    if (value) {
      setErrors((prev) => ({ ...prev, dropoff_address: undefined }));
    } else {
      setErrors((prev) => ({
        ...prev,
        dropoff_address: t("This field is required."),
      }));
    }
    updateBookingData();
  };

  const handleDropoffTimeChange = (e) => {
    const newTime = e.target.value;
    setDropoffTime(newTime);

    if (!isWithinWorkingHours(newTime)) {
      setErrors((prev) => ({
        ...prev,
        dropoffTime: `${t("We are available from")} ${formatTimeForDisplay(
          working_hours_from
        )} ${t("to")} ${formatTimeForDisplay(working_hours_to)}.`,
      }));
    } else {
      setErrors((prev) => ({ ...prev, dropoffTime: undefined }));
    }
    updateBookingData();
  };

  const updateBookingData = () => {
    setBookingData((prev) => ({
      ...prev,
      pickupData: {
        pickup_location_id: pickupPlaceId,
        pickup_address: pickupAddress,
        pickup_date: pickupDate,
        pickup_time: formatTo24Hour(pickupTime),
      },
      dropoffData: {
        dropoff_location_id: dropoffPlaceId,
        dropoff_address: dropoffAddress,
        dropoff_date: dropoffDate,
        dropoff_time: formatTo24Hour(dropoffTime),
      },
    }));
  };

  useEffect(() => {
    if (showErrors) {
      validateFields();
    } else {
      setErrors({});
    }
  }, [showErrors]);

  useEffect(() => {
    updateBookingData();
  }, [pickupAddress, pickupTime, dropoffAddress, dropoffTime]);

  const handlePaymentSubmit = async () => {
    setShowErrorMessages(true);
    setIsSubmitted(true);
    // First validate all fields
    const isValid = validateFields();
    if (!isValid) {
      return; // Don't proceed if validation fails
    }
    if (!isRecaptchaLoaded) {
      setRecaptchaError(t("جاري تحميل نظام التحقق، يرجى الانتظار"));
      return;
    }
    // Get reCAPTCHA token first
    const token = await getRecaptchaToken();
    console.log("reCAPTCHA Token:", token); // Debugging log

    setRecaptchaToken(token);

    if (!token) {
      toast.error(t("Please complete the reCAPTCHA verification"));
      return;
    }

    if (!bookingData.driverDetails?.name) return;
    if (!bookingData.driverDetails?.email) return;

    const birthDateObj = new Date(bookingData.driverDetails?.birthdate);
    const today = new Date();
    let age = today.getFullYear() - birthDateObj.getFullYear();
    const monthDifference = today.getMonth() - birthDateObj.getMonth();
    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDateObj.getDate())
    ) {
      age--;
    }
    const [minAge, maxAge] = selectedCar?.req_driver_age.split("_").map(Number);
    console.log("minAge", minAge, "maxAge", maxAge);
    if (age < minAge || age > maxAge) {
      const errorMessage = `${t(
        "Driver's age should be between"
      )} ${minAge} ${t("and")} ${maxAge}.`;
      toast.error(errorMessage);
      return;
    }

    if (!bookingData.driverDetails?.birthdate) return;
    if (!bookingData?.driverDetails?.phone_number) return;
    if (!bookingData?.driverDetails?.accept_terms) return;
    if (!pickupAddress) return;
    if (!dropoffAddress) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(bookingData.driverDetails?.email)) {
      toast.error(t("Please enter a valid email address"));
      return;
    }

    const payload = {
      pickup_date: pickupDate,
      pickup_time: formatTo24Hour(pickupTime),
      dropoff_date: dropoffDate,
      dropoff_time: formatTo24Hour(dropoffTime),
      car_id: selectedCar.id,
      additional_services: additionalServices
        .filter((service) => service.isChecked)
        .map((service) => {
          const serviceObject = { id: service.id };
          if (service.quantity > 0) {
            serviceObject.quantity = service.quantity;
          }
          return serviceObject;
        }),
      insurance_id: selectedInsuranceId,
      pickup_location_id: pickupPlaceId,
      dropoff_location_id: dropoffPlaceId,
      pickup_address: pickupAddress,
      dropoff_address: dropoffAddress,
      name: bookingData.driverDetails?.name,
      phone_number: bookingData.driverDetails?.phone_number,
      whatsapp: bookingData.driverDetails?.whatsapp,
      telegram: bookingData.driverDetails?.telegram,
      birthdate: bookingData.driverDetails?.birthdate,
      email: bookingData.driverDetails?.email,
      comments: bookingData.driverDetails?.comments,
      accept_terms: bookingData.driverDetails?.accept_terms,
      read_privacy_policy: bookingData.driverDetails?.read_privacy_policy,
      "g-recaptcha-response": token, // Add the reCAPTCHA token to the payload
    };

    try {
      const response = await handleSubmit("bookings", payload);
      if (response) {
        toast.success("The car is booked successfully!");
        clearDriverDetails();
        clearPickupAnddropOffDetails();
        setBookingData({});
        setTimeout(() => {
          window.location.reload();
        }, 2000);
        window.open(response.payment_url, "_blank"); // Open in a new tab/window
      }
    } catch (error) {
      console.error("Failed to submit:", error);
      toast.error("Failed to send data.");
    }
  };

  const handlePaymentClick = () => {
    setShowPaymentPopup(true);
    setShowBookingPopups(false);
    setShowCarDetails(false);
  };

  const handleBookingClick = () => {
    setShowBookingPopups(true);
    setShowPaymentPopup(false);
    setShowCarDetails(false);
  };

  const handleCarClick = () => {
    setShowCarDetails(true);
    setShowPaymentPopup(false);
    setShowBookingPopups(false);
     if (contentRef.current) {
    contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
  }
  };
  const bookingFormRef = useRef(null); // Add this ref

  const handleButtonClick = () => {
    if (showCarDetails) {
      handleBookingClick();
      setTimeout(() => {
        if (bookingFormRef.current) {
          bookingFormRef.current.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 50);
    } else if (showBookingPopups) {
      handlePaymentClick();
    }
  };

  const handleBookingChange = (data) => {
    setBookingData((prevData) => ({
      ...prevData,
      driverDetails: { ...prevData.driverDetails, ...data.driverDetails },
    }));
  };

  const openTermsPopup = () => {
    setShowTermsPopup(true);
  };

  const closeTermsPopup = () => {
    setShowTermsPopup(false);
  };

  const openPolicyPopup = () => {
    setShowPolicyPopup(true);
  };

  const closePolicyPopup = () => {
    setShowPolicyPopup(false);
  };

  const handlePolicyClose = () => {
    setShowPolicy(false);
  };

  const handlePolicyClick = () => {
    setShowPolicy(!showPolicy);
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        handleClose(); // Call the close function
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside); // Cleanup
    };
  }, []);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        handleClose(); // Call the close function
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside); // Cleanup
    };
  }, []);
  const handleClose = () => {
    document.body.style.overflow = "auto";

    clearDriverDetails();
    clearPickupAnddropOffDetails();
    onClose();
  };

  const areRequiredFieldsFilled = () => {
    return (
      bookingData.driverDetails?.name &&
      bookingData.driverDetails?.birthdate &&
      bookingData.driverDetails?.email &&
      bookingData.driverDetails?.phone_number &&
      bookingData.driverDetails?.accept_terms &&
      bookingData.driverDetails?.read_privacy_policy &&
      pickupAddress &&
      dropoffAddress &&
      pickupTime &&
      dropoffTime
    );
  };
  useEffect(() => {
    // Disable body scroll when popup mounts
    document.body.style.overflow = "hidden";

    // Re-enable body scroll when popup unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  const [showPickupMap, setShowPickupMap] = useState(false);
  const [showDropoffMap, setShowDropoffMap] = useState(false);
  return (
    <div className="container mx-auto">
      <ToastContainer />
      <div className="flex">
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-start z-50">
          <div
            ref={popupRef}
            className="md:w-[70%] mt-[1rem] max-sm:w-[100%] max-h-screen flex flex-col"
          >
            <div className="bg-[#FFFFFF] h-[4rem] justify-center flex backdrop-blur-[50px] rounded-t-lg shadow-xl items-center">
              <div
                className={`w-[50%] rounded-tl-md flex justify-center items-center lg:h-full h-[3rem] ${
                  showCarDetails
                    ? "text-white bg-secondary font-[700] "
                    : "text-[#666666] bg-[#D4D4D4] font-[200]"
                } lg:text-[1.5rem] md:text-[1.5rem] text-[1rem] leading-[2rem] cursor-pointer`}
                onClick={handleCarClick}
              >
                <div className="flex items-center gap-x-2">
                  <img
                    style={{
                      filter: showCarDetails
                        ? "none"
                        : "brightness(0) saturate(100%) invert(39%) sepia(0%) saturate(1223%) hue-rotate(178deg) brightness(93%) contrast(83%)",
                    }}
                    className="w-[1rem] h-[1rem]"
                    src={car}
                  />
                  <p> {t("Car")}</p>
                </div>
              </div>
              {/* <div
                style={{
                  background: showBookingPopups
                    ? "linear-gradient(-90deg, #3DB73D 0%, #BCBCBC 100%)"
                    : "linear-gradient(90deg, #3DB73D 0%, #BCBCBC 100%)",
                }}
                className="w-[100%] h-[0.1rem] bg-white mt-2"
              ></div> */}
              <div
                className={`lg:text-[1.5rem] md:text-[1.5rem] text-[1rem] rounded-tr-md h-full flex items-center justify-center w-[50%]  leading-[2rem] ${
                  showBookingPopups
                    ? "bg-secondary text-white font-[700]"
                    : "text-[#666666] bg-[#D4D4D4] font-[200]"
                } cursor-pointer`}
                onClick={handleBookingClick}
              >
                <div className="flex items-center gap-x-2">
                  <img
                    className={`lg:w-[1.5rem] lg:h-[1.5rem] md:w-[1.5rem] md:h-[1.5rem] w-[1rem] h-[1rem] ${
                      showBookingPopups ? "filter brightness-0 invert" : ""
                    }`}
                    src={booking}
                  />

                  <p> {t("Booking")}</p>
                </div>
              </div>
            </div>

            <div  ref={contentRef}  className="flex-grow overflow-y-auto scrollbar-hide relative">
              {showPolicy && (
                <div className="absolute top-2 w-full h-full bg-white z-10">
                  <CarInsurancePolicy
                    onClose={handlePolicyClose}
                    selectedCar={selectedCar}
                  />
                </div>
              )}
              {showTermsPopup && (
                <div className="absolute top-2 w-full h-full bg-white z-10">
                  <TermsCondition onClose={closeTermsPopup} addMargin={false} />
                </div>
              )}
              {showPolicyPopup && (
                <div className="absolute top-2 w-full h-full bg-white z-10">
                  <PrivacyPolicy onClose={closePolicyPopup} addMargin={false} />
                </div>
              )}
              {showCarDetails && (
                <div className="grid md:grid-cols-1 gap-x-4 lg:grid-cols-2">
                  <div className="h-auto lg:h-[calc(100vh-50px)] overflow-y-auto scrollbar-hide lg:pt-2 lg:rounded-lg shadow-lg">
                    <div className="flex flex-col lg:space-y-4">
                      {/* CarImage shown only on mobile */}
                      <div className="block lg:hidden">
                        <CarImage cityCar={selectedCar} />
                      </div>

                     <div> <CarSpecifications selectedCar={selectedCar} /></div>
                      <CarRequirement selectedCar={selectedCar} />
                      <div className="hidden lg:block">
                        <CarImage cityCar={selectedCar} />
                      </div>
                      <CarInsurance
                        onCostSubmit={onCostSubmit}
                        selectedCar={selectedCar}
                        onInsuranceSelect={onInsuranceSelect}
                        onPolicyClick={handlePolicyClick}
                      />
                      <div>
                        <CarServices
                          onCostSubmit={onCostSubmit}
                          selectedCar={selectedCar}
                          onServicesChange={onServicesChange}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="h-auto lg:h-[calc(100vh-50px)] overflow-y-auto scrollbar-hide lg:pt-2 lg:rounded-lg shadow-lg">
                    <div className="flex flex-col space-y-4">
                      <CarPrice
                        isBooked={isBooked}
                        selectedInsurance={selectedInsuranceType}
                        selectedCar={selectedCar}
                        duration={duration}
                        totalCost={totalCost}
                        ownerPercentage={ownerPercentage}
                        webPercentage={webPercentage}
                        pickupDate={pickupDate}
                        dropoffDate={dropoffDate}
                      />
                      <div className="">
                        <CarBookButton
                          onClick={handleButtonClick}
                          buttonText={t("Continue")}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showBookingPopups && (
                <div
                  ref={bookingFormRef}
                  className="grid lg:grid-cols-2 md:grid-cols-1 gap-x-4"
                >
                  <div className="h-auto lg:h-[calc(100vh-50px)] overflow-y-auto scrollbar-hide lg:pt-2 lg:rounded-lg shadow-lg">
                    <div className="flex flex-col lg:space-y-2">
                      {/* Pick-up Booking Section */}
                      <div className="w-full bg-white lg:rounded-lg py-2 px-4">
                        <div>
                          <div className="flex justify-between items-center">
                            <div className="flex">
                              <p className="block px-2 text-sm font-medium text-gray-900">
                                {t("Pick-up place")}
                              </p>
                              <div className="text-red-600">*</div>
                            </div>
                            <p className="text-[0.8rem] leading-[1.3rem] font-[700]">
                              {pickupDate}
                            </p>
                          </div>
                          <form className="max-w-lg mx-auto space-y-2">
                            <div className="flex">
                              <input
                                className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#333333] font-[400] lg:rounded-lg w-[100%] p-2.5 text-[0.8rem] leading-[1.5rem]"
                                value={selectedPickupPlaceName}
                                required
                              />
                            </div>
                            <div className="relative">
                              <input
                                className={`border ${
                                  errors.pickup_address
                                    ? "border-red-500"
                                    : "border-[#BDBDBD]"
                                } focus:outline-none placeholder:text-[#959595] font-[400] lg:rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]`}
                                placeholder={t(
                                  "Please choose the pick-up address"
                                )}
                                value={pickupAddress}
                                onChange={handlePickupAddressChange}
                                onClick={() => setShowPickupMap(true)}
                                readOnly
                              />
                              {showPickupMap && (
                                <div className="absolute z-10 bg-white p-4 border rounded-lg shadow-lg mt-1 w-full">
                                  <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-bold">
                                      Select Pickup Location
                                    </h3>
                                    <button
                                      onClick={() => setShowPickupMap(false)}
                                      className="text-gray-500 hover:text-gray-700"
                                    >
                                      <IoMdClose size={20} />
                                    </button>
                                  </div>
                                  <MapComponent
                                    onAddressSelect={(address) => {
                                      setPickupAddress(address);
                                      setShowPickupMap(false);
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                            {errors.pickup_address && (
                              <p className="text-red-500 text-sm mt-1">
                                {errors.pickup_address}
                              </p>
                            )}

                            <div className="flex gap-x-1">
                              <label
                                htmlFor="pickup-time"
                                className="block text-sm font-medium text-gray-900"
                              >
                                {t("Pick-up time")}
                              </label>
                              <div className="text-red-600">*</div>
                            </div>
                            <div className="flex">
                              <input
                                type="time"
                                id="pickup-time"
                                className={`rounded-none rounded-l-lg bg-gray-50 border ${
                                  errors.pickupTime
                                    ? "border-red-500"
                                    : "border-gray-300"
                                } text-gray-900 leading-none focus:ring-blue-500 focus:border-blue-500 block flex-1 w-full text-sm p-2.5 `}
                                min="09:00"
                                max="18:00"
                                value={pickupTime}
                                onChange={handlePickupTimeChange}
                                required
                              />
                              <span
                                className={`inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border ${
                                  errors.pickupTime
                                    ? "border-red-500"
                                    : "border-gray-300"
                                } rounded-s-0 border-s-0 rounded-e-md`}
                              >
                                <svg
                                  className="w-4 h-4 text-gray-500"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </span>
                            </div>
                            {errors.pickupTime && (
                              <p className="text-red-500">
                                {errors.pickupTime}
                              </p>
                            )}
                            <p className="text-[0.8rem]">
                              Timezone:{" "}
                              <span className="font-[700]">{timezone}</span>
                            </p>
                          </form>
                        </div>

                        {/* Drop-off Booking Section */}
                        <div>
                          <div className="flex justify-between items-center">
                            <div className="flex">
                              <p className="block mt-2 px-2 text-sm font-medium text-gray-900 ">
                                {t("Drop-off place")}
                              </p>
                              <div className="text-red-600  mt-2 ">*</div>
                            </div>
                            <p className="text-[0.8rem] leading-[1.3rem] font-[700]">
                              {dropoffDate}
                            </p>
                          </div>
                          <form className="max-w-lg mx-auto space-y-2">
                            <div className="flex">
                              <input
                                className="border border-[#BDBDBD] focus:outline-none placeholder:text-[#333333] font-[400] lg:rounded-lg w-[100%] p-2.5 text-[0.8rem] leading-[1.5rem]"
                                value={selectedDropOffPlaceName}
                                required
                              />
                            </div>
                            <div className="relative">
                              <input
                                className={`border ${
                                  errors.dropoff_address
                                    ? "border-red-500"
                                    : "border-[#BDBDBD]"
                                } focus:outline-none placeholder:text-[#959595] font-[400] lg:rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]`}
                                placeholder={t(
                                  "Please choose the drop-off address"
                                )}
                                value={dropoffAddress}
                                onChange={handleDropoffAddressChange}
                                onClick={() => setShowDropoffMap(true)}
                                readOnly
                              />
                              {showDropoffMap && (
                                <div className="absolute z-10 bg-white p-4 border rounded-lg shadow-lg mt-1 w-full">
                                  <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-bold">
                                      Select Dropoff Location
                                    </h3>
                                    <button
                                      onClick={() => setShowDropoffMap(false)}
                                      className="text-gray-500 hover:text-gray-700"
                                    >
                                      <IoMdClose size={20} />
                                    </button>
                                  </div>
                                  <MapComponent
                                    onAddressSelect={(address) => {
                                      setDropoffAddress(address);
                                      setShowDropoffMap(false);
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                            {errors.dropoff_address && (
                              <p className="text-red-500 text-sm mt-1">
                                {errors.dropoff_address}
                              </p>
                            )}

                            <div className="flex gap-x-1">
                              <label
                                htmlFor="dropoff-time"
                                className="block mt-2 text-sm font-medium text-gray-900 "
                              >
                                {t("Drop-off time")}
                              </label>
                              <div className="text-red-600 mt-1">*</div>
                            </div>
                            <div className="flex">
                              <input
                                type="time"
                                id="dropoff-time"
                                className={`rounded-none rounded-l-lg bg-gray-50 border ${
                                  errors.dropoffTime
                                    ? "border-red-500"
                                    : "border-gray-300"
                                } text-gray-900 leading-none focus:ring-blue-500 focus:border-blue-500 block flex-1 w-full text-sm p-2.5 `}
                                min="09:00"
                                max="18:00"
                                value={dropoffTime}
                                onChange={handleDropoffTimeChange}
                                required
                              />
                              <span
                                className={`inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border ${
                                  errors.dropoffTime
                                    ? "border-red-500"
                                    : "border-gray-300"
                                } rounded-s-0 border-s-0 rounded-e-md`}
                              >
                                <svg
                                  className="w-4 h-4 text-gray-500 "
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </span>
                            </div>
                            {errors.dropoffTime && (
                              <p className="text-red-500">
                                {errors.dropoffTime}
                              </p>
                            )}
                            <p className="text-[0.8rem]">
                              Timezone:{" "}
                              <span className="font-[700]">{timezone}</span>
                            </p>
                          </form>
                        </div>
                      </div>
                      <div className="lg:mb-9">
                        <DriverDetails
                          openTermsPopup={openTermsPopup}
                          openPolicyPopup={openPolicyPopup}
                          showErrors={showErrorMessages}
                          onChange={handleBookingChange}
                          selectedCar={selectedCar}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="h-auto lg:h-[calc(100vh-50px)] overflow-y-auto scrollbar-hide lg:pt-2 lg:rounded-lg shadow-lg">
                    <div className="flex flex-col space-y-4">
                      <CarPrice
                        selectedInsurance={selectedInsuranceType}
                        selectedCar={selectedCar}
                        duration={duration}
                        totalCost={totalCost}
                        ownerPercentage={ownerPercentage}
                        webPercentage={webPercentage}
                        pickupDate={pickupDate}
                        dropoffDate={dropoffDate}
                      />
                      <div>
                        <CarBookButton
                          onClick={handlePaymentSubmit}
                          buttonText={t("Pay Now")}
                          // disabled={!areRequiredFieldsFilled()}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div>
          <div
            onClick={handleClose}
            className="text-[white] fixed lg:top-7 md:top-4 lg:right-44 md:right-16 right-0 top-0 cursor-pointer lg:text-5xl text-5xl z-50"
          >
            <img
              className="lg:w-[2.5rem] lg:h-[2.5rem] w-[2rem] h-[2rem]"
              src={close}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;
