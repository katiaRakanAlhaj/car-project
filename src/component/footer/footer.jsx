// // components/Footer.js
// import { FaInstagram } from "react-icons/fa";
// import { IoLogoYoutube } from "react-icons/io";
// import sms from "../../assets/images/sms.png";
// import call from "../../assets/images/call.png";
// import logo from "../../assets/images/Car RENTERZ S1 1.png";
// import Location from "../../assets/images/location.png";
// import facebook from "../../assets/images/facebook.png";
// import useFetchData from "../../hooks/useFetchData";
// import FooterLink from "./footerLink"; // Import the reusable link component
// import { FaXTwitter } from "react-icons/fa6";
// import { Link, useLocation } from "react-router-dom"; // Import Link
// import { useTranslation } from "react-i18next";

// function Footer({ contactData, footerData, countryData, copyData }) {
//   const Links = [
//     { label: "More about us", path: "/about" },
//     { label: "Countries", path: "/country" },
//   ];
//   const location = useLocation(); // Get current location

//   const { t } = useTranslation();
//   const handleLinkClick = (path) => {
//     if (location.pathname === path) {
//       window.location.reload(); // Refresh the page if the same path
//     }
//   };
//   return (
//     <footer className="bg-gradient-to-b from-[#006FD6] to-[#003A70] mt-[7rem]">
//       <div className="py-10 container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
//         <div className="col-span-full md:col-span-1 flex flex-col items-center md:items-start">
//        <Link to = "/">
//        <img
//             className="max-w-[18rem] h-[5rem]"
//             src={footerData?.data?.logo}
//             alt="Logo"
//           />
//        </Link>
//           <p className="text-[#FAFAFA] font-[400] text-[1.1rem] mt-[1rem] flex text-justify">
//             {footerData?.data?.description}
//           </p>
//           <div className="flex mt-[0.6rem] items-center gap-x-6">
//             <FooterLink
//               href={contactData?.data?.facebook}
//               icon={<img src={facebook} className="w-[1.8rem]" />}
//               label=""
//             />
//             <FooterLink
//               href={contactData?.data?.youtube}
//               icon={<IoLogoYoutube className="text-white text-[1.6rem]" />}
//               label=""
//             />
//             <FooterLink
//               href={contactData?.data?.instagram}
//               icon={<FaInstagram className="text-white text-[1.8rem]" />}
//               label=""
//             />
//             <FooterLink
//               href={contactData?.data?.x}
//               icon={<FaXTwitter className="text-white text-[1.7rem]" />}
//               label=""
//             />
//           </div>
//         </div>
//         <div className="col-span-full md:col-span-2 flex flex-col md:flex-row justify-between text-white text-[1.5rem] whitespace-nowrap">
//           <ul className="space-y-8 md:space-y-0 lg:space-y-8 md:flex md:flex-col">
//             <li className="flex flex-col gap-y-1">
//               <div className="flex flex-row gap-x-2 items-center">
//                 <img src={sms} className="w-[1.5rem]" />
//                 <p className="text-[1rem] font-[400]">{t("Email")}</p>
//               </div>
//               <p className="font-[700] text-[1.2rem]">
//                 {contactData?.data?.email}
//               </p>
//             </li>
//             <li className="flex flex-col gap-y-1">
//               <div className="flex flex-row gap-x-2 items-center">
//                 <img src={call} className="w-[1.5rem]" />
//                 <p className="text-[1rem] font-[400]">{t("Phone Number")}</p>
//               </div>
//               <p className="font-[700] text-[1.2rem]">
//                 {contactData?.data?.phone}
//               </p>
//             </li>
//             <li className="flex flex-col gap-y-1">
//               <div className="flex flex-row gap-x-2 items-center">
//                 <img src={Location} className="w-[1.5rem]" />
//                 <p className="text-[1rem] font-[400]">{t("Location")}</p>
//               </div>
//               <p className="font-[700] text-[1.2rem]">
//                 {contactData?.data?.address}
//               </p>
//             </li>
//           </ul>
//           {/* Dynamically rendering countries with links */}
//           <ul className="space-y-2 font-[400] text-[1rem] md:ml-10">
//             <li className="font-[700] text-[1.2rem]">{t("Locations")}</li>
//             {countryData?.data?.map((country) => (
//               <li key={country.id} className="underline text-[#FAFAFA]">
//                 <Link to={`/countries/${country.id}/cities?key=home`}>
//                   {country.name.charAt(0).toUpperCase() + country.name.slice(1)}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//           {/* More Links Section */}
//           <ul className="space-y-2 md:ml-10">
//             <li className="font-[700] text-[1.2rem]">{t("More Links")}</li>
//             {Links.map((link, index) => (
//               <li key={index} className="underline text-[1rem] text-[#FAFAFA]">
//                 <Link to={link.path} onClick={() => handleLinkClick(link.path)}>{link.label}</Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="lg:ml-[4rem]">
//           <p className="text-white font-[700] text-[1.2rem] mb-[0.5rem]">
//             {t("Register")}
//           </p>
//           <a
//             target="_blank"
//             href="https://car-renterz.e-solutionsgroup.org/guest/register"
//           >
//             <p className="text-white underline font-[400] text-[1.2rem] mb-[0.5rem]">
//               {t("Sign Up")}
//             </p>
//           </a>
//           <a
//             target="_blank"
//             href="https://car-renterz.e-solutionsgroup.org/guest/login"
//           >

//             <p className="text-white underline font-[400] text-[1.2rem] ">
//               {t("Sign In")}
//             </p>
//           </a>
//         </div>
//       </div>
//       <div className="w-full h-[4rem] shadow-md shadow-black bg-[#292929] text-white text-[1.1rem] flex items-center justify-center font-[700]">
//         {
//          copyData?.data?.name
//          }
//       </div>
//     </footer>
//   );
// }

// export default Footer;
// components/Footer.js
import { FaInstagram } from "react-icons/fa";
import { IoLogoWhatsapp, IoLogoYoutube } from "react-icons/io";
import sms from "../../assets/images/letter.png";
import call from "../../assets/images/phone.png";
import logo from "../../assets/images/Car RENTERZ S1 1.png";
import Location from "../../assets/images/location.png";
import facebook from "../../assets/images/FACE.png";
import wats from "../../assets/images/wats.png";

import useFetchData from "../../hooks/useFetchData";
import FooterLink from "./footerLink"; // Import the reusable link component
import { FaXTwitter } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom"; // Import Link
import { useTranslation } from "react-i18next";

function Footer({ contactData, footerData, countryData, copyData }) {
  const { t } = useTranslation();
  const Links = [
    { label: t("More about us"), path: "/about" },
    { label: t("Countries"), path: "/country" },
    {
      label: t("Privacy Policy"),
      path: "/privacypolicy",
      target: "_blank", // Open in new tab
      rel: "noopener noreferrer", // Security best practice
    },
    {
      label: t("Terms and Conditions"),
      path: "/termsandconditions", // Make sure this path exists
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ];

  const location = useLocation(); // Get current location

  const handleLinkClick = (path) => {
    if (location.pathname === path) {
      window.location.reload(); // Refresh the page if the same path
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#006FD6] to-[#003A70] mt-[7rem]">
      <div className="py-10 containerFooter mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 px-4">
        {/* Column 1: Logo and Social Media */}
        <div className="flex flex-col col-span-5">
          <Link to="/">
            <img
              className="max-w-[30rem] h-[10rem]"
              src={footerData?.data?.logo}
              alt="Logo"
            />
          </Link>
          {/* <div className="flex mt-4 items-center gap-x-6">
            <FooterLink
              href={contactData?.data?.facebook}
              icon={<img src={facebook} className="w-[1.8rem]" />}
              label=""
            />
            <FooterLink
              href={contactData?.data?.youtube}
              icon={<IoLogoYoutube className="text-white text-[1.6rem]" />}
              label=""
            />
            <FooterLink
              href={contactData?.data?.instagram}
              icon={<FaInstagram className="text-white text-[1.8rem]" />}
              label=""
            />
            <FooterLink
              href={contactData?.data?.x}
              icon={<FaXTwitter className="text-white text-[1.7rem]" />}
              label=""
            />
          </div> */}
        </div>

        {/* Column 3: Locations */}
        <div className="text-white col-span-2">
          <ul className="space-y-2">
            <li className="font-[700] text-[1.2rem]">{t("Locations")}</li>
            {countryData?.data?.map((country) => (
              <li
                key={country.id}
                className="underline text-[#FAFAFA] text-[1rem]"
              >
                <Link to={`/countries/${country.id}/cities?key=home`}>
                  {country.name.charAt(0).toUpperCase() + country.name.slice(1)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: More Links */}
        <div className="text-white col-span-3 flex">
          <ul className="space-y-2">
            <li className="font-[700] text-[1.2rem]">{t("More Links")}</li>
            {Links.map((link, index) => (
              <li key={index} className="underline text-[1rem] text-[#FAFAFA]">
                {link.target ? (
                  <a
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-white"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    to={link.path}
                    onClick={() => handleLinkClick(link.path)}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        {/* Column 2: Contact Information */}
        <div className="text-white col-span-1 flex justify-center ">
          <ul className="space-y-4">
            <li className="flex flex-col gap-y-1">
              <div className="flex flex-row gap-x-2 items-center">
                <img src={sms} className="w-[1.2rem]" />
                <p className="font-[500] text-[1rem]">
                  {contactData?.data?.email}
                </p>
              </div>
            </li>
            <li className="flex flex-col gap-y-1">
              <div className="flex flex-row gap-x-2 items-center">
                <img src={call} className="w-[1.5rem]" />
                <p dir="ltr" className="font-[500] text-[1rem]">
                  {contactData?.data?.phone}
                </p>
              </div>
            </li>
            <li className="flex flex-col gap-y-1">
              <div className="flex flex-row gap-x-2 items-center">
                <img src={Location} className="w-[1.5rem]" />
                <p className="font-[500] text-[1rem] text-nowrap">
                  {contactData?.data?.address}
                </p>{" "}
              </div>
              <div className="flex justify-center mt-4  gap-x-4">
                <FooterLink
                  href={contactData?.data?.instagram}
                  icon={<FaInstagram className="text-white text-[1.2rem]" />}
                  label=""
                />
                <FooterLink
                  href={contactData?.data?.facebook}
                  icon={<img src={facebook} className="w-[1.2rem]" />}
                  label=""
                />
                <FooterLink
                  href={contactData?.data?.x}
                  icon={<FaXTwitter className="text-white text-[1.2rem]" />}
                  label=""
                />
                <FooterLink
                  href={contactData?.data?.youtube}
                  icon={<IoLogoYoutube className="w-[1.2rem]" />}
                  label=""
                />
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="w-full h-[4rem] shadow-md shadow-black bg-[#292929] text-white text-[1.1rem] flex items-center justify-center font-[700]">
        {copyData?.data?.name}
      </div>
    </footer>
  );
}

export default Footer;
