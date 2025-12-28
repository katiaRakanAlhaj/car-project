import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import PhoneInput from "react-phone-input-2"; // Import PhoneInput
import "react-phone-input-2/lib/style.css"; // Import the CSS for react-phone-input-2
import TermsCondition from "./termsCondition";

const DriverDetails = ({
  openPolicyPopup,
  onChange,
  openTermsPopup,
  showErrors,
  selectedCar,
}) => {
  const [name, setName] = useState("");
  const [birthdate, setBirthDate] = useState("");
  const [email, setEmail] = useState("");
  const [phone_number, setPhoneNumber] = useState("");
  const [checkedWhatsApp, setCheckedWhatsApp] = useState(false);
  const [checkedTelegram, setCheckedTelegram] = useState(false);
  const [comments, setComments] = useState("");
  const [checkedTerm, setCheckedTerm] = useState(false);
  const [checkedPolicy, setCheckedPolicy] = useState(false);
  const [errors, setErrors] = useState({});
  const [isTermsPopupOpen, setIsTermsPopupOpen] = useState(false);
  const { t } = useTranslation();
  useEffect(() => {
    const storedName = localStorage.getItem("name");
    const storedBirthdate = localStorage.getItem("birthdate");
    const storedEmail = localStorage.getItem("email");
    const storedPhoneNumber = localStorage.getItem("phone_number");
    const storedComments = localStorage.getItem("comments");
    const storedWhatsApp = localStorage.getItem("whatsapp") === "true";
    const storedTelegram = localStorage.getItem("telegram") === "true";
    const storedTerm = localStorage.getItem("accept_terms") === "true";
    const storedPolicy = localStorage.getItem("read_privacy_policy") === "true";

    if (storedName) setName(storedName);
    if (storedBirthdate) setBirthDate(storedBirthdate);
    if (storedEmail) setEmail(storedEmail);
    if (storedPhoneNumber) setPhoneNumber(storedPhoneNumber);
    if (storedComments) setComments(storedComments);
    setCheckedWhatsApp(storedWhatsApp);
    setCheckedTelegram(storedTelegram);
    setCheckedTerm(storedTerm);
    setCheckedPolicy(storedPolicy);
  }, []);

  // Save data to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem("name", name);
    localStorage.setItem("birthdate", birthdate);
    localStorage.setItem("email", email);
    localStorage.setItem("phone_number", phone_number);
    localStorage.setItem("comments", comments);
    localStorage.setItem("whatsapp", checkedWhatsApp);
    localStorage.setItem("telegram", checkedTelegram);
    localStorage.setItem("accept_terms", checkedTerm);
    localStorage.setItem("read_privacy_policy", checkedPolicy);
  }, [
    name,
    birthdate,
    email,
    phone_number,
    comments,
    checkedWhatsApp,
    checkedTelegram,
    checkedTerm,
    checkedPolicy,
  ]);
  const requirements = {
    driverAge: selectedCar?.req_driver_age, // Default range if not provided
  };
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0"); // Get day and pad with zero
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Get month (0-indexed) and pad
    const year = date.getFullYear(); // Get full year
    return `${day}-${month}-${year}`; // Return formatted date
  };
  const handleInputChange = (setter) => (event) => {
    const value = event.target.value;
    setter(value);
    onChange({ driverDetails: { [event.target.name]: value } });

    // Clear error message if applicable
    if (errors[event.target.name]) {
      setErrors((prev) => ({ ...prev, [event.target.name]: undefined }));
    }
    if (event.target.name === "birthdate") {
      const formattedDate = formatDate(value);
      onChange({ driverDetails: { birthdate: formattedDate } });
    } else {
      onChange({ driverDetails: { [event.target.name]: value } });
    }

    // Specific handling for name and comments fields to show/hide error messages
    if (event.target.name === "name" && !value) {
      setErrors((prev) => ({ ...prev, name: t("This field is required.") }));
    }
    // if (event.target.name === "comments" && !value) {
    //   setErrors((prev) => ({
    //     ...prev,
    //     comments: t("This field is required."),
    //   }));
    // }
  };

  const validateFields = () => {
    const newErrors = {};
    const today = new Date();
    const currentYear = today.getFullYear();

    // Check if name is provided
    if (!name) newErrors.name = t("This field is required.");

    // Validate birthdate and calculate age

    // Check if email is provided
    if (!email) {
      newErrors.email = t("This field is required.");
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple regex for email validation
      if (!emailPattern.test(email)) {
        newErrors.email = t("The email format is not correct.");
      }
    }

    // Check if phone number is provided
    if (!phone_number) {
      newErrors.phone_number = t("This field is required.");
    }

    // Check if terms are accepted
    if (!checkedTerm) {
      newErrors.accept_terms = t("You must accept the Terms of use.");
    }

    // Check if privacy policy is accepted
    if (!checkedPolicy) {
      newErrors.accept_policy = t("You must accept the Privacy policy.");
    }

    // Check if comments are provided
    // if (!comments) newErrors.comments = t("This field is required.");
    if (!birthdate) {
      newErrors.birthdate = t("This field is required.");
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  // Validate fields when showErrors changes
  useEffect(() => {
    if (showErrors) {
      validateFields();
    }
  }, [showErrors, birthdate, email]); // Include birthdate to re-validate on change

  const handlePhoneChange = (value) => {
    setPhoneNumber(value);
    if (!value) {
      setErrors((prev) => ({
        ...prev,
        phone_number: t("This field is required."),
      }));
    } else {
      setErrors((prev) => ({ ...prev, phone_number: undefined }));
    }
    onChange({ driverDetails: { phone_number: value } });
  };

  const handleWhatsAppChange = () => {
    setCheckedWhatsApp((prev) => {
      const newCheckedWhatsApp = !prev;
      onChange({ driverDetails: { whatsapp: newCheckedWhatsApp } });
      return newCheckedWhatsApp;
    });
  };

  const handleTelegramChange = () => {
    setCheckedTelegram((prev) => {
      const newCheckedTelegram = !prev;
      onChange({ driverDetails: { telegram: newCheckedTelegram } });
      return newCheckedTelegram;
    });
  };

  const handleTermChange = () => {
    setCheckedTerm((prev) => {
      const newCheckedTerm = !prev;
      onChange({ driverDetails: { accept_terms: newCheckedTerm } });
      if (newCheckedTerm) {
        setErrors((prev) => ({ ...prev, accept_terms: undefined })); // Clear error if checked
      } else {
        setErrors((prev) => ({
          ...prev,
          accept_terms: t("You must accept the Terms of use."),
        })); // Set error if unchecked
      }
      return newCheckedTerm;
    });
  };

  const handlePolicyChange = () => {
    setCheckedPolicy((prev) => {
      const newCheckedPolicy = !prev;
      onChange({ driverDetails: { read_privacy_policy: newCheckedPolicy } });
      if (newCheckedPolicy) {
        setErrors((prev) => ({ ...prev, accept_policy: undefined })); // Clear error if checked
      } else {
        setErrors((prev) => ({
          ...prev,
          accept_policy: t("You must accept the Privacy policy."),
        })); // Set error if unchecked
      }
      return newCheckedPolicy;
    });
  };

  const closePopup = () => {
    setIsTermsPopupOpen(false);
  };

  return (
    <div className="backdrop-blur-[50px] lg:mb-8 bg-[#FFFFFF] lg:rounded-lg py-2 px-4">
      <div className="flex justify-between items-center">
        <div className="flex gap-x-1">
          <p className="text-[1rem] leading-[1.8rem] text-[#333333] font-bold">
            {t("Main driver’s details")}
          </p>
          <div className="text-red-600">*</div>
        </div>
      </div>
      <form className="max-w-lg mx-auto space-y-2">
        <InputField
          placeholder={t("Full name")}
          required
          name="name"
          value={name}
          onChange={handleInputChange(setName)}
          errorMessage={showErrors && errors.name}
        />
        <div className="flex">
          <input
            className={`border ${
              showErrors && errors.birthdate
                ? "border-red-500"
                : "border-[#BDBDBD]"
            } focus:outline-none placeholder:text-[#959595] font-normal rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]`}
            type="date"
            placeholder={t("Date of Birth (YYYY-MM-DD)")}
            required
            name="birthdate"
            value={birthdate}
            onChange={handleInputChange(setBirthDate)}
            errorMessage={showErrors && errors.birthdate}
          />
        </div>
        {showErrors && errors.birthdate && (
          <p className="text-red-500">{errors.birthdate}</p>
        )}
        <InputField
          placeholder={t("Email")}
          required
          name="email"
          value={email}
          onChange={handleInputChange(setEmail)}
          errorMessage={showErrors && errors.email}
        />
        <div className="flex gap-x-1 mt-2">
          <div className="relative flex w-full">
            <PhoneInput
              country={"sy"} // Set default country code (Syria)
              value={phone_number}
              onChange={handlePhoneChange}
              inputClass={`border ${
                showErrors && errors.phone_number
                  ? "border-red-500"
                  : "border-[#BDBDBD]"
              } focus:outline-none placeholder:text-[#959595] font-normal rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]`}
              buttonClass="border border-[#BDBDBD]"
              containerStyle={{ width: "100%" }}
              inputStyle={{ width: "100%" }}
            />
          </div>
        </div>
        {showErrors && errors.phone_number && (
          <p className="text-red-500">{errors.phone_number}</p>
        )}
        <div className="flex gap-x-1">
          <Checkbox
            label={t("WhatsApp")}
            checked={checkedWhatsApp}
            onChange={handleWhatsAppChange}
          />
          <Checkbox
            label={t("Telegram")}
            checked={checkedTelegram}
            onChange={handleTelegramChange}
          />
        </div>
        <textarea
          placeholder={t("Comments")}
          name="comments"
          value={comments}
          onChange={handleInputChange(setComments)}
          className="border border-[#BDBDBD] flex items-center justify-center w-full py-6 px-2 focus:outline-none rounded-lg placeholder:text-[#959595] font-normal"
        />
        {showErrors && errors.comments && (
          <p className="text-red-500">{errors.comments}</p>
        )}
        <div className="flex flex-col gap-y-1">
          <div className="flex gap-x-1">
            <Checkbox
              label={
                <span className="cursor-pointer">
                  {t("I accept the Terms of use")}
                </span>
              }
              highlightedText="the Terms of use"
              checked={checkedTerm}
              onChange={handleTermChange}
              onLabelClick={openTermsPopup}
              bordered
            />

            <div className="text-red-600">*</div>
          </div>
          {showErrors && errors.accept_terms && (
            <p className="text-red-500">{errors.accept_terms}</p>
          )}
          <div className="flex gap-x-1 cursor-pointer">
            <Checkbox
              label={t("I have read the Privacy policy")}
              highlightedText="the Privacy policy"
              checked={checkedPolicy}
              onChange={handlePolicyChange}
              onLabelClick={openPolicyPopup}
              bordered
            />
            <div className="text-red-600">*</div>
          </div>
          {showErrors && errors.accept_policy && (
            <p className="text-red-500">{errors.accept_policy}</p>
          )}
        </div>
        {/* Terms of Use Popup */}
      </form>
    </div>
  );
};

const InputField = ({
  placeholder,
  required,
  name,
  value,
  onChange,
  errorMessage,
}) => (
  <div className="flex flex-col">
    <div className="flex">
      <input
        name={name}
        value={value}
        onChange={onChange}
        className={`border ${
          errorMessage ? "border-red-500" : "border-[#BDBDBD]"
        } focus:outline-none placeholder:text-[#959595] font-normal rounded-lg w-full p-2.5 text-[0.8rem] leading-[1.5rem]`}
        placeholder={placeholder}
        required={required}
      />
    </div>
    {errorMessage && <p className="text-red-500">{errorMessage}</p>}
  </div>
);

const Checkbox = ({
  bordered,
  onLabelClick,
  label,
  checked,
  onChange,
  error,
}) => (
  <div className="flex items-center gap-x-1">
    <input
      type="checkbox"
      id={`${
        typeof label === "string" ? label.toLowerCase() : "custom-checkbox"
      }`}
      className="hidden"
      checked={checked}
      onChange={onChange}
    />
    <label
      htmlFor={`${
        typeof label === "string" ? label.toLowerCase() : "custom-checkbox"
      }`}
      className={`flex items-center border border-secondary ${
        checked ? "bg-secondary" : "bg-white"
      }
                justify-center w-4 h-4 rounded-full cursor-pointer 
                transition-colors duration-200 ease-in-out `}
    >
      {checked && <span className="text-white text-[0.8rem]">✓</span>}
    </label>
    <span
      onClick={onLabelClick}
      className={`ml-1 text-[0.8rem] ${
        bordered ? "border border-b-red-600" : ""
      } text-gray-700`}
    >
      {label}
    </span>
    {error && <p className="text-red-500 text-[0.8rem] ml-2">{error}</p>}
  </div>
);

export default DriverDetails;
