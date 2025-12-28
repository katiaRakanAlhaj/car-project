import { FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import sms from "../../assets/images/letter.png";
import call from "../../assets/images/phone.png";
import location from "../../assets/images/location.png";
import facebook from "../../assets/images/Face.png";
import wats from "../../assets/images/wats.png";
import FooterLink from "./footerLink"; // Import the reusable link component
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom"; // Import Link
import { useTranslation } from "react-i18next";

function FooterMobile({ contactData, footerData, countryData, copyData }) {
  const { t } = useTranslation();

const Links = [
  { label: t("More about us"), path: "/about" },
  { label: t('Countries'), path: "/country" },
  {
    label: t("Privacy Policy"),
    path: "/privacypolicy",
    target: "_blank",  // Open in new tab
    rel: "noopener noreferrer"  // Security best practice
  },
  {
    label: t("Terms and Conditions"),
    path: "/termsandconditions",  // Make sure this path exists
    target: "_blank",
    rel: "noopener noreferrer"
  }
];
  return (
    <footer className="bg-gradient-to-b from-[#006FD6] to-[#003A70] mt-[7rem]">
      <div className="py-10 container mx-auto flex flex-col md:flex-row justify-between items-start">
        <div className="md:w-1/3 w-full mb-6">
          <Link to="/">
            <img
              className="max-w-[18rem] h-[5rem]"
              src={footerData?.data?.logo}
              alt="Logo"
            />
          </Link>

          {/* <div className="flex mt-[0.6rem] items-center gap-x-4">
            <FooterLink
              href={contactData?.data?.facebook}
              icon={<img src={facebook} className="w-[1.5rem]" />}
              label=""
            />
            <FooterLink
              href={contactData?.data?.youtube}
              icon={<IoLogoYoutube className="text-white text-[1.5rem]" />}
              label=""
            />
            <FooterLink
              href={contactData?.data?.instagram}
              icon={<FaInstagram className="text-white text-[1.5rem]" />}
              label=""
            />
            <FooterLink
              href={contactData?.data?.x}
              icon={<FaXTwitter className="text-white text-[1.5rem]" />}
              label=""
            />
          </div> */}
        </div>
        <div className="md:w-2/3 w-full flex flex-col gap-y-4 text-white">
          <ul className="space-y-4">
            <li className="flex items-center">
              <img src={sms} className="w-[1.5rem] mr-2" />
              <p className="font-[500] text-[1rem]">
                {contactData?.data?.email}
              </p>
              <div></div>
            </li>
            <li className="flex items-center">
              <img src={call} className="w-[1.5rem] mr-2" />
              <p className="font-[500] text-[1rem]">
                {contactData?.data?.phone}
              </p>
              <div></div>
            </li>
            <li className="flex items-center">
              <img src={location} className="w-[1.5rem] mr-2" />
              <p className="font-[500] text-[1rem]">
                {contactData?.data?.address}
              </p>
              <div></div>
            </li>
            <div className="flex gap-x-4">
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
          </ul>
          {/* Dynamically rendering countries with links */}
          <ul className="space-y-2 font-[400] text-[0.9rem]">
            <li className="font-[700] text-[1rem]">{t("Locations")}</li>
            {countryData?.data?.map((country) => (
              <li key={country.id} className="underline text-[#FAFAFA]">
                {/* Wrap country name in Link */}
                <Link to={`/countries/${country.id}/cities?key=home`}>
                  {country.name.charAt(0).toUpperCase() + country.name.slice(1)}{" "}
                  {/* Capitalizing the first letter */}
                </Link>
              </li>
            ))}
          </ul>
          {/* More Links Section */}
          <ul className="space-y-2">
            <li className="font-[700] text-[1rem]">{t("More Links")}</li>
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
      </div>
      <div className="w-full h-[4rem] shadow-md shadow-black bg-[#292929] text-white text-[1rem] flex items-center justify-center font-[700]">
        {copyData?.data?.name}
      </div>
    </footer>
  );
}

export default FooterMobile;
