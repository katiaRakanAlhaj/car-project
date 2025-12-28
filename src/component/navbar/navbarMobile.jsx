import React, { useContext, useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa"; // Import icons for hamburger menu
import car from "../../assets/images/logo1.png";
import carLogo from "../../assets/images/logo2.png";
import flag from "../../assets/images/flag.png.jpg"; // Default flag (English)
import emirateFlag from "../../assets/images/Emirates.png"; // Flag for Arabic
import spanFlag from "../../assets/images/spain.jpg"; // Spanish flag
import franceFlag from "../../assets/images/france.png"; // French flag
import germanyFlag from "../../assets/images/germany.png"; // German flag
import chineseFlag from "../../assets/images/chinese.png"; // Chinese flag
import russiaFlag from "../../assets/images/russia.png"; // Russian flag
import { MyContext } from "../store";
import i18n from "../../i18n";
import { useTranslation } from "react-i18next";
import { MdOutlineArrowLeft, MdOutlineArrowRight } from "react-icons/md";
const NavbarMobile = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get the current location
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // State for mobile menu
  const [dropdownOpen, setDropdownOpen] = useState(false); // State for language dropdown
  const [flagSrc, setFlagSrc] = useState(flag); // State for current flag
  const { language, setLanguage, contactRef } = useContext(MyContext); // Get language from context

  // Effect to initialize language and flag from localStorage
  useEffect(() => {
    const storedLanguage = localStorage.getItem("language") || "en";
    const storedFlag =
      storedLanguage === "ar"
        ? emirateFlag
        : storedLanguage === "es"
        ? spanFlag
        : storedLanguage === "fr"
        ? franceFlag
        : storedLanguage === "ger"
        ? germanyFlag
        : storedLanguage === "zh"
        ? chineseFlag
        : storedLanguage === "ru"
        ? russiaFlag
        : flag; // Set the appropriate flag image based on language
    setLanguage(storedLanguage);
    setFlagSrc(storedFlag);
    i18n.changeLanguage(storedLanguage); // Set initial language in i18next
  }, [setLanguage]);

  const toggleMobileMenu = () => {
    // Introduce a delay before opening the menu
    setTimeout(() => {
      setIsMobileMenuOpen((prevState) => !prevState);
    }, 300); // 300 milliseconds delay
  };

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const handleChange = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
    setLanguage(lang);

    // Set the appropriate flag based on the selected language
    const newFlagSrc =
      lang === "ar"
        ? emirateFlag
        : lang === "es"
        ? spanFlag
        : lang === "fr"
        ? franceFlag
        : lang === "ger"
        ? germanyFlag
        : lang === "zh"
        ? chineseFlag
        : lang === "ru"
        ? russiaFlag
        : flag;

    setFlagSrc(newFlagSrc);
    setDropdownOpen(false);
    window.location.reload(); // Reload the page to apply language change
  };
  const { t } = useTranslation();
  const handleContactClick = () => {
    setDropdownOpen(false);
      setIsMobileMenuOpen(false); 
    if (location.pathname === "/") {
      contactRef?.current?.scrollIntoView({
        behavior: "smooth", // This enables smooth scrolling
      });
    } else {
      navigate("/#contact");
    }
  };
  return (
    <div className="absolute z-20 w-full bg-transparent">
      {/* Mobile Navbar */}
      <div className="flex justify-between items-center py-5 px-5">
        <div className="flex-grow" />{" "}
        {/* Empty div to push button to the right */}
        <button onClick={toggleMobileMenu} className="text-3xl z-30 text-white">
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      <div>
        <Link to="/">
          <div className=" absolute top-4 px-4">
            <div className="flex flex-col">
              <img
                className="w-[4rem] h-[2.5rem] object-contain"
                src={car}
                alt="Car Logo"
              />
              <img
                className="w-[6rem] h-[1.5rem] object-contain mt-[0.4rem]"
                src={carLogo}
                alt="Car"
              />
            </div>{" "}
          </div>
        </Link>
      </div>
      {/* Mobile Menu Items */}
      <div
        dir={i18n.language === "ar" ? "rtl" : "ltr"}
        style={{ maxHeight: "100vh", overflowY: "auto" }} // Added overflow-y
        className={`fixed inset-0 bg-primary flex flex-col items-start p-5 transition-all duration-500 ease-linear ${
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <Link to="/" onClick={toggleMobileMenu} className="w-full  px-4 py-2">
          <p className="font-[700] text-[1.3rem] text-white">{t("Home")}</p>
        </Link>
        <Link
          to="/country"
          onClick={toggleMobileMenu}
          className="w-full  px-4 py-2"
        >
          <p className={`font-[700] text-white text-[1.3rem]`}>
            {t("Countries")}
          </p>
        </Link>
        <Link
          to="/tourism"
          onClick={toggleMobileMenu}
          className="w-full  px-4 py-2"
        >
          <p className={`font-[700] text-white text-[1.3rem]`}>
            {t("Tourism")}
          </p>
        </Link>
        <Link
          to="/about"
          onClick={toggleMobileMenu}
          className="w-full  px-4 py-2"
        >
          <p className={`font-[700] text-white text-[1.3rem]`}>
            {t("About Us")}
          </p>
        </Link>

        <p
          onClick={handleContactClick}
          className="font-[700] px-4 text-white text-[1.3rem] cursor-pointer"
        >
          {t("Contact Us")}
        </p>

        <a
          target="_blank"
          href={`https://carrenterz.com/guest/login?locale=${language}`}
        >
          <p className=" px-4 py-2 font-[700] text-white text-[1.3rem] cursor-pointer">
            {t("Sign In")}
          </p>
        </a>
        {/* Language Selector */}
        <div className="relative">
          <div
            className="w-[7.5rem] h-[2rem] px-4 gap-x-2 rounded-full flex items-center text-center cursor-pointer"
            onClick={toggleDropdown} // Toggle dropdown on click
          >
            <img className="w-[2rem] h-[1rem]" src={flagSrc} alt="Flag" />
          </div>

          <div
            className={`absolute right-0 mt-1 w-[100%] bg-white rounded-md shadow-lg z-10 transition-all duration-500 ease-linear ${
              dropdownOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="py-1">
              <div
                className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleChange("ar")} // Arabic flag
              >
                <img
                  className="w-[1.5rem] h-[1rem] mr-2"
                  src={emirateFlag}
                  alt="Arabic Flag"
                />
                <p className="text-gray-800">Arabic</p>
              </div>
              <div
                className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleChange("en")} // English flag
              >
                <img
                  className="w-[1.5rem] h-[1rem] mr-2"
                  src={flag}
                  alt="English Flag"
                />
                <p className="text-gray-800">English</p>
              </div>
              <div
                className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleChange("es")} // Spanish flag
              >
                <img
                  className="w-[1.5rem] h-[1rem] mr-2"
                  src={spanFlag}
                  alt="Spanish Flag"
                />
                <p className="text-gray-800">Spanish</p>
              </div>
              <div
                className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleChange("fr")} // French flag
              >
                <img
                  className="w-[1.5rem] h-[1rem] mr-2"
                  src={franceFlag}
                  alt="French Flag"
                />
                <p className="text-gray-800">French</p>
              </div>
              <div
                className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleChange("ger")} // German flag
              >
                <img
                  className="w-[1.5rem] h-[1rem] mr-2"
                  src={germanyFlag}
                  alt="German Flag"
                />
                <p className="text-gray-800">German</p>
              </div>
              <div
                className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleChange("zh")} // Chinese flag
              >
                <img
                  className="w-[1.5rem] h-[1rem] mr-2"
                  src={chineseFlag}
                  alt="Chinese Flag"
                />
                <p className="text-gray-800">Chinese</p>
              </div>
              <div
                className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleChange("ru")} // Russian flag
              >
                <img
                  className="w-[1.5rem] h-[1rem] mr-2"
                  src={russiaFlag}
                  alt="Russian Flag"
                />
                <p className="text-gray-800">Russian</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavbarMobile;
