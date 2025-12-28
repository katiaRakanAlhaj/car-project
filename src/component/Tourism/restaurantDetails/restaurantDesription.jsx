import { useTranslation } from "react-i18next";
import { FaPhone } from "react-icons/fa6";
import { GrFacebookOption } from "react-icons/gr";
import { PiInstagramLogoFill } from "react-icons/pi";

const RestaurantDescription = ({ restaurant }) => {
  const { t } = useTranslation();

  const formatAdditionalInfo = (info) => {
    if (!info) return null;
    const formattedInfo = info.replace(/^"|"$/g, "").replace(/\\n/g, "\n");
    const parts = formattedInfo
      .split(/\.{1,2}|\/|:|\n/)
      .filter((part) => part.trim() !== "");
    return parts.map((part, index) => (
      <p key={index} className="mb-2">
        {part.trim()}
      </p>
    ));
  };
  return (
    <div className="bg-white md:h-[46vh] h-auto overflow-y-auto scroll2 p-4 rounded-lg">
      <h1 className="text-primary font-[700] text-[1.5rem] mb-2">
        {restaurant?.category?.name}
      </h1>
      <p className="text-[#333333] font-[400] text-[1.1rem] leading-[1.5rem]">
        {restaurant?.description}
      </p>
      <div className="border-b-[0.5px] border-dashed border-[#525252] my-2 w-full"></div>
      <div className="grid lg:grid-cols-2 gap-x-8">

        <div>
          <p className="text-[#666666] font-[400] text-[1rem] mb-[2rem]">
            {t("Contact Info")}
          </p>

          <div className="flex gap-x-2 items-center mt-[1rem] mb-[1rem]">
            <span className="text-secondary">
              <FaPhone />
            </span>
            <p>{restaurant?.phone}</p>
          </div>

          <div className="flex gap-x-2 items-center mb-[1rem]">
            <span className="text-primary">
              <a
                href={restaurant?.facebook_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GrFacebookOption />
              </a>
            </span>
            {restaurant?.facebookAddress && (
              <p className="text-nowrap">{restaurant?.facebookAddress}</p>
            )}
          </div>

          <div className="flex gap-x-2 items-center">
            <span className="text-[#7A0078]">
              <a
                href={restaurant?.instagram_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PiInstagramLogoFill />
              </a>
            </span>
            {restaurant?.instagramAddress && (
              <p className="text-nowrap">{restaurant?.instagramAddress}</p>
            )}
          </div>
        </div>
                <div>{formatAdditionalInfo(restaurant?.additional_information)}</div>

      </div>
    </div>
  );
};

export default RestaurantDescription;
