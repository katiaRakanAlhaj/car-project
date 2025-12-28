import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MyContext } from "../store";
import i18n from "../../i18n";
import { useTranslation } from "react-i18next";
import { MdOutlineArrowLeft, MdOutlineArrowRight } from "react-icons/md";
import car from "../../assets/images/logo1.png";
import carLogo from "../../assets/images/logo2.png";
import flag from "../../assets/images/flag.png.jpg"; // Default flag (English)
import emirateFlag from "../../assets/images/Emirates.png"; // Flag for Arabic
import spanFlag from "../../assets/images/spain.jpg"; // Spanish flag
import franceFlag from "../../assets/images/france.png"; // French flag
import germanyFlag from "../../assets/images/germany.png"; // German flag
import chineseFlag from "../../assets/images/chinese.png"; // Chinese flag
import russiaFlag from "../../assets/images/russia.png"; // Russian flag
import useLoaderScroll from "../../hooks/useLoaderScroll";
import Loader from "../loader/loader";
import i18next from "i18next";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage, contactRef } = useContext(MyContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [flagSrc, setFlagSrc] = useState(flag);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const isArabic = i18n.language === "ar";
  const dropdownRef = useRef(null);

  // Effect to initialize language and flag from localStorage
  useEffect(() => {
    const storedLanguage = localStorage.getItem("language") || "en";
    setLanguage(storedLanguage);
    updateFlag(storedLanguage);
    i18next.changeLanguage(storedLanguage);
  }, [setLanguage]);

  // Effect to handle clicks outside the dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const updateFlag = (lang) => {
    const flags = {
      ar: emirateFlag,
      es: spanFlag,
      fr: franceFlag,
      ger: germanyFlag,
      zh: chineseFlag,
      ru: russiaFlag,
      en: flag,
    };
    setFlagSrc(flags[lang] || flag);
  };

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const handleChange = (lang) => {
    setLoading(true);
    i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
    setLanguage(lang);
    updateFlag(lang);
    setDropdownOpen(false);
    
    setTimeout(() => {
      setLoading(false);
      window.location.reload();
    }, 1000);
  };

  // const handleContactClick = () => {
  //   setDropdownOpen(false);
  //   if (location.pathname === "/") {
  //     contactRef?.current?.scrollIntoView();
  //   } else {
  //     navigate("/#contact");
  //   }
  // };
  const handleContactClick = () => {
    setDropdownOpen(false);
    if (location.pathname === "/") {
      contactRef?.current?.scrollIntoView({
        behavior: 'smooth', // This enables smooth scrolling
      });
    } else {
      navigate("/#contact");
    }
  };
  const closeDropdown = () => {
    setDropdownOpen(false);
  };

  useLoaderScroll(loading);

  return (
    <div>
      {loading && (
        <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
          <div className="loader">Loading...</div>
        </div>
      )}
      <div className="absolute left-0 right-0 flex justify-between py-10 lg:px-20 md:px-2 z-20 bg-transparent">
        <div
          className={`flex justify-between ${
            language === "fr" || language === "ger" ? "gap-[6rem]" : "gap-[3rem]"
          }`}
        >
          <NavLink  to="/" label={t("Home")} onClick={closeDropdown} />
          <NavLink to="/Country" label={t("Countries")} onClick={closeDropdown} />
          <NavLink to="/Tourism" label={t("Tourism")} onClick={closeDropdown} />
        </div>
        <Link to="/" onClick={closeDropdown}>
          <div className="flex flex-col justify-center items-center ml-[4rem] mt-[-2rem]">
            <img className="w-[8rem] h-[7rem]" src={car} alt="Car Logo" />
            <img
              className="w-[15rem] h-[2rem] mt-[0.4rem]"
              src={carLogo}
              alt="Car"
            />
          </div>
        </Link>
        <div
          className={`flex ${
            language === "fr" ||
            language === "ger" ||
            language === "ru" ||
            language === "zh"
              ? "gap-[5rem]"
              : "gap-[3rem]"
          }`}
        >
          <NavLink to="/About" label={t("About Us")} onClick={closeDropdown} />
          <p
            onClick={()=>handleContactClick()}
            className={`font-[700]  ${i18next.language == "ger"? 'text-wrap':'text-nowrap'} text-[#333333] w-[6rem] h-[2rem] text-[1.2rem] cursor-pointer`}
          >
            {t("Contact Us")}
          </p>
          <a
            target="_blank"
            href={`https://carrenterz.com/guest/login?locale=${language}`}
          >
          <button
            className="font-[400] bg-gradient-to-l from-[#3DB73D] to-[#1E751E] text-nowrap text-[white] rounded-full w-full px-[0.5rem] h-[2rem] text-[1rem] cursor-pointer"
          >
            {t("Sign In")}
          </button>
          </a>
          <div ref={dropdownRef}>
            <LanguageDropdown
              dropdownOpen={dropdownOpen}
              toggleDropdown={toggleDropdown}
              flagSrc={flagSrc}
              language={language}
              isArabic={isArabic}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// const NavLink = ({ to, label, onClick }) => {
//   const location = useLocation();
//   return (
//     <Link to={to} onClick={onClick}>
//       <div
//         className={`font-[700] text-nowrap items-center text-center w-[120%] px-[0.5rem] h-[2rem] text-[1.2rem] ${
//           location.pathname === to
//             ? "bg-gradient-to-l items-center flex justify-center from-[#3DB73D] to-[#1E751E] text-white rounded-3xl"
//             : "text-[#333333]"
//         }`}
//       >
//         {label}
//       </div>
//     </Link>
//   );
// };
const NavLink = ({ to, label, onClick }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const targetPath = to;

  // Check if the current route is a direct match or a nested route under "country"
  const isActive =
    currentPath === targetPath || // Exact match (e.g., "/country")
    (targetPath === "/Country" && (
      currentPath.startsWith("/countries") || // "/countries/2/cities"
      currentPath.startsWith("/cars/filter") ||  // "/cars/filter/2/5"
      currentPath.startsWith("/destinations")
    ));

  return (
    <Link to={to} onClick={onClick}>
      <div
        className={`font-[700] text-nowrap items-center text-center w-[120%] px-[0.5rem] h-[2rem] text-[1.2rem] ${
          isActive
            ? "bg-gradient-to-l items-center flex justify-center from-[#3DB73D] to-[#1E751E] text-white rounded-3xl"
            : "text-[#333333]"
        }`}
      >
        {label}
      </div>
    </Link>
  );
};
const LanguageDropdown = ({
  dropdownOpen,
  toggleDropdown,
  flagSrc,
  language,
  isArabic,
  onChange,
}) => (
  <div className="relative">
    <div
   
      onClick={toggleDropdown}
    >
      <img className="w-[2rem] h-[1rem] mt-[0.5rem] cursor-pointer" src={flagSrc} alt="Flag" />

    </div>
    {dropdownOpen && (
      <div
        className={`absolute right-0 mt-1 w-[8rem] bg-white rounded-md shadow-lg z-10 transition-all duration-500 ease-linear`}
      >
        <LanguageOptions onChange={onChange} />
      </div>
    )}
  </div>
);

const LanguageOptions = ({ onChange }) => {
  const languages = [
    { code: "ar", name: "Arabic", flag: emirateFlag },
    { code: "en", name: "English", flag },
    { code: "es", name: "Spanish", flag: spanFlag },
    { code: "fr", name: "French", flag: franceFlag },
    { code: "ger", name: "German", flag: germanyFlag },
    { code: "zh", name: "Chinese", flag: chineseFlag },
    { code: "ru", name: "Russian", flag: russiaFlag },
  ];
  return (
    <div className="py-1">
      {languages.map(({ code, name, flag }) => (
        <div
          dir={i18n.language === "ar" ? "ltr" : "ltr"}
          key={code}
          className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
          onClick={() => onChange(code)}
        >
          <img
            className="w-[1.5rem] h-[1rem] mr-2"
            src={flag}
            alt={`${name} Flag`}
          />
          <p className="text-gray-800">{name}</p>
        </div>
      ))}
    </div>
  );
};

export default Navbar;