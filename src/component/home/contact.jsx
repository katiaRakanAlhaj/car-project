// import React, { useContext, useEffect, useState } from "react";
// import "./home-style.css";
// import useSubmitData from "../../hooks/useSubmitData";
// import useFetchData from "../../hooks/useFetchData";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { useTranslation } from "react-i18next";
// import { MyContext } from "../store";

// // Enhanced Input Field Component with error handling
// const InputField = ({ placeholder, value, onChange, type = "text", error }) => (
//   <div className="w-full">
//     <input
//       placeholder={placeholder}
//       value={value}
//       onChange={onChange}
//       type={type}
//       style={{ border: error ? "solid 1px red" : "solid 1px #BDBDBD" }}
//       className={`font-[400] text-[1.2rem] text-[#7C7C7C] w-[100%] h-[3.5rem] rounded-sm py-[1.125rem] px-[1.4375rem] ${
//         error ? "border-red-500" : ""
//       }`}
//     />
//     {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//   </div>
// );

// // Enhanced TextArea Field Component with error handling
// const TextAreaField = ({ placeholder, value, onChange, error }) => (
//   <div className="w-full">
//     <textarea
//       placeholder={placeholder}
//       value={value}
//       onChange={onChange}
//       style={{ border: error ? "solid 1px red" : "solid 1px #BDBDBD" }}
//       className={`font-[400] text-[1.2rem] text-[#7C7C7C] w-[100%] h-[10rem] mt-[1rem] py-[1.125rem] px-[1.4375rem] rounded-sm ${
//         error ? "border-red-500" : ""
//       }`}
//     />
//     {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//   </div>
// );

// const Contact = ({ contactForm }) => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");
//   const [phone, setPhone] = useState("");
//   const [recaptchaToken, setRecaptchaToken] = useState("");
//   const [recaptchaError, setRecaptchaError] = useState("");
//   const [isRecaptchaLoaded, setIsRecaptchaLoaded] = useState(false);
//   // Error states
//   const [errors, setErrors] = useState({
//     name: "",
//     email: "",
//     message: "",
//     phone: "",
//   });

//   const [handleSubmit, loading, success, isErr, err] = useSubmitData();
//   const { data: contactData } = useFetchData("contact-info");
//   const { t } = useTranslation();
//   const { contactRef } = useContext(MyContext);

//   const validateEmail = (email) => {
//     const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return re.test(email);
//   };

//   const handleEmailChange = (e) => {
//     const value = e.target.value;
//     setEmail(value);
//     setErrors((prev) => ({ ...prev, email: "" }));
//   };

//   const handlePhoneChange = (e) => {
//     const value = e.target.value.replace(/[^0-9]/g, "");
//     setPhone(value);
//     setErrors((prev) => ({ ...prev, phone: "" }));
//   };

//   const validateForm = () => {
//     let valid = true;
//     const newErrors = {
//       name: "",
//       email: "",
//       message: "",
//       phone: "",
//     };

//     if (!name.trim()) {
//       newErrors.name = t("This field is required.");
//       valid = false;
//     }

//     if (!email.trim()) {
//       newErrors.email = t("This field is required.");
//       valid = false;
//     } else if (!validateEmail(email)) {
//       newErrors.email = t("Please enter a valid email address");
//       valid = false;
//     }

//     if (!message.trim()) {
//       newErrors.message = t("This field is required.");
//       valid = false;
//     }

//     if (!phone.trim()) {
//       newErrors.phone = t("This field is required.");
//       valid = false;
//     }

//     setErrors(newErrors);
//     return valid;
//   };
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

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     if (!isRecaptchaLoaded) {
//       setRecaptchaError(t("جاري تحميل نظام التحقق، يرجى الانتظار"));
//       return;
//     }

//     // Get reCAPTCHA token first
//     const token = await getRecaptchaToken();
//     console.log("reCAPTCHA Token:", token); // Debugging log
//     setRecaptchaToken(token);
//     if (!validateForm()) {
//       return;
//     }

//     const payload = {
//       name,
//       email,
//       message,
//       phone,
//       "g-recaptcha-response": token, // Use the token retrieved above
//     };
//     try {
//       const response = await handleSubmit("contacts", payload);

//       // Check if response exists and status is 201
//       if (response) {
//         // Reset form and errors after successful submission
//         setName("");
//         setEmail("");
//         setMessage("");
//         setPhone("");
//         setRecaptchaToken("");

//         setErrors({
//           name: "",
//           email: "",
//           message: "",
//           phone: "",
//         });
//         // Reset reCAPTCHA
        
//         toast.success(t("Message sent successfully!"));
       
//       } else {
//         toast.error(t("Failed to send message."));
//         // Reset reCAPTCHA on error
      
//       }
//     } catch (error) {
//       console.error("Failed to submit:", error);
//       toast.error(t("Failed to send message."));
   
//     }
//   };

//   return (
//     <div className="container mx-auto">
//       <div
//         ref={contactRef}
//         className="grid lg:grid-cols-2 gap-x-12 items-start mt-[7rem]"
//         id="contact"
//       >
//         <div className="relative">
//           <div className="h-[100vh]">
//             <iframe
//               src={contactData?.data?.location}
//               width="100%"
//               height="100%"
//               allowFullScreen={true}
//               loading="lazy"
//             ></iframe>
//           </div>
//           <div className="fade-overlay"></div>
//         </div>
//         <div className="form box-shadow w-[100%] lg:w-[100%] h-[100%] py-10 px-12">
//           <h1 className="text-primary font-[700] text-[1.8rem]">
//             {contactForm?.data?.title}
//           </h1>
//           <p className="text-[#525252] font-[400] mt-[0.5rem] text-[1.2rem]">
//             {contactForm?.data?.desc}
//           </p>
//           <form onSubmit={handleFormSubmit}>
//             <div className="grid md:grid-cols-2 gap-[1.5rem] mt-[1rem]">
//               <InputField
//                 placeholder={t("Name")}
//                 value={name}
//                 onChange={(e) => {
//                   setName(e.target.value);
//                   setErrors((prev) => ({ ...prev, name: "" }));
//                 }}
//                 error={errors.name}
//               />
//               <InputField
//                 placeholder={t("Phone Number")}
//                 value={phone}
//                 onChange={handlePhoneChange}
//                 type="tel"
//                 error={errors.phone}
//               />
//             </div>
//             <div className="mt-[1rem]">
//               <InputField
//                 placeholder={t("Email")}
//                 value={email}
//                 onChange={handleEmailChange}
//                 type="email"
//                 error={errors.email}
//               />
//             </div>

//             <div className="mt-[1rem]">
//               <TextAreaField
//                 placeholder={t("Feedback or question")}
//                 value={message}
//                 onChange={(e) => {
//                   setMessage(e.target.value);
//                   setErrors((prev) => ({ ...prev, message: "" }));
//                 }}
//                 error={errors.message}
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-[100%] h-[4rem] bg-secondary rounded-[0.5rem] text-white mt-[1rem] font-[700] text-[1.5rem]"
//               disabled={loading}
//             >
//               {loading ? `${t("Send Feedback")}...` : t("Send Feedback")}
//             </button>
//           </form>
//         </div>
//         <ToastContainer />
//       </div>
//     </div>
//   );
// };

// export default Contact;
import React, { useContext, useEffect, useState } from "react";
import "./home-style.css";
import useSubmitData from "../../hooks/useSubmitData";
import useFetchData from "../../hooks/useFetchData";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";
import { MyContext } from "../store";

// Enhanced Input Field Component with error handling
const InputField = ({ placeholder, value, onChange, type = "text", error }) => (
  <div className="w-full">
    <input
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      type={type}
      style={{ border: error ? "solid 1px red" : "solid 1px #BDBDBD" }}
      className={`font-[400] text-[1.2rem] text-[#7C7C7C] w-[100%] h-[3.5rem] rounded-sm py-[1.125rem] px-[1.4375rem] ${
        error ? "border-red-500" : ""
      }`}
    />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

// Enhanced TextArea Field Component with error handling
const TextAreaField = ({ placeholder, value, onChange, error }) => (
  <div className="w-full">
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{ border: error ? "solid 1px red" : "solid 1px #BDBDBD" }}
      className={`font-[400] text-[1.2rem] text-[#7C7C7C] w-[100%] h-[10rem] mt-[1rem] py-[1.125rem] px-[1.4375rem] rounded-sm ${
        error ? "border-red-500" : ""
      }`}
    />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

const Contact = ({ contactForm }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [recaptchaError, setRecaptchaError] = useState("");
  const [isRecaptchaLoaded, setIsRecaptchaLoaded] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
    phone: "",
  });

  const [handleSubmit, loading, success, isErr, err] = useSubmitData();
  const { data: contactData } = useFetchData("contact-info");
  const { t } = useTranslation();
  const { contactRef } = useContext(MyContext);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setErrors((prev) => ({ ...prev, email: "" }));
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setPhone(value);
    setErrors((prev) => ({ ...prev, phone: "" }));
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      name: "",
      email: "",
      message: "",
      phone: "",
    };

    if (!name.trim()) {
      newErrors.name = t("This field is required.");
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email = t("This field is required.");
      valid = false;
    } else if (!validateEmail(email)) {
      newErrors.email = t("Please enter a valid email address");
      valid = false;
    }

    if (!message.trim()) {
      newErrors.message = t("This field is required.");
      valid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = t("This field is required.");
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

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

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!isRecaptchaLoaded) {
      setRecaptchaError(t("جاري تحميل نظام التحقق، يرجى الانتظار"));
      return;
    }

    const token = await getRecaptchaToken();
    console.log("reCAPTCHA Token:", token);
    setRecaptchaToken(token);

    if (!validateForm()) return;

    const payload = {
      name,
      email,
      message,
      phone,
      "g-recaptcha-response": token,
    };

    try {
      const response = await handleSubmit("contacts", payload);

      if (response) {
        setName("");
        setEmail("");
        setMessage("");
        setPhone("");
        setRecaptchaToken("");

        setErrors({
          name: "",
          email: "",
          message: "",
          phone: "",
        });

        toast.success(t("Message sent successfully!"));
      } else {
        toast.error(t("Failed to send message."));
      }
    } catch (error) {
      console.error("Failed to submit:", error);
      toast.error(t("Failed to send message."));
    }
  };

  return (
    <div className="container mx-auto">
      <div
        ref={contactRef}
        className="grid lg:grid-cols-2 gap-x-12 mt-[7rem] items-start"
        id="contact"
      >
        <div className="map-container relative">
          <div className="h-[83vh]">
            <iframe
              src={contactData?.data?.location}
              width="100%"
              height="100%"
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
          </div>
          <div className="fade-overlay"></div>
        </div>

        <div className="form box-shadow w-[100%] lg:h-[83vh] py-10 px-12">
          <h1 className="text-primary font-[700] text-[1.8rem]">
            {contactForm?.data?.title}
          </h1>
          <p className="text-[#525252] font-[400] mt-[0.5rem] text-[1.2rem]">
            {contactForm?.data?.desc}
          </p>

          <form onSubmit={handleFormSubmit}>
            <div className="grid md:grid-cols-2 gap-[1.5rem] mt-[1rem]">
              <InputField
                placeholder={t("Name")}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: "" }));
                }}
                error={errors.name}
              />
              <InputField
                placeholder={t("Phone Number")}
                value={phone}
                onChange={handlePhoneChange}
                type="tel"
                error={errors.phone}
              />
            </div>
            <div className="mt-[1rem]">
              <InputField
                placeholder={t("Email")}
                value={email}
                onChange={handleEmailChange}
                type="email"
                error={errors.email}
              />
            </div>
            <div className="mt-[1rem]">
              <TextAreaField
                placeholder={t("Feedback or question")}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setErrors((prev) => ({ ...prev, message: "" }));
                }}
                error={errors.message}
              />
            </div>
            <button
              type="submit"
              className="w-[100%] h-[4rem] bg-secondary rounded-[0.5rem] text-white mt-[1rem] font-[700] lg:text-[1.5rem] text-[1rem]"
              disabled={loading}
            >
              {loading ? `${t("Send Feedback")}...` : t("Send Feedback")}
            </button>
          </form>
        </div>

        <ToastContainer />
      </div>
    </div>
  );
};

export default Contact;
