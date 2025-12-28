// src/component/common/Banner.jsx
import React, { useState, useEffect } from "react";

const Banner = ({ data, titleKey = "name" }) => {
  const [bannerImage, setBannerImage] = useState("");

  useEffect(() => {
    if (data && data.data) {
      setBannerImage(data.data.banner);
    }
  }, [data]);

  return (
    <div className="w-full lg:h-[60svh] h-[40vh] relative">
      {/* Mobile background with gradient */}
      <div
        className="absolute bg-cover inset-0 -z-10 transition-all duration-700 block lg:hidden"
        style={{
          backgroundImage: `
            linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
            url(${bannerImage})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      />

      {/* Desktop background with gradient */}
      <div
        className="absolute bg-cover inset-0 -z-10 transition-all duration-700 hidden lg:block"
        style={{
    backgroundImage: `
            linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
            linear-gradient(0.06deg, rgba(255, 255, 255, 0) 61.39%, #FFFFFF 98.6%),
            url(${bannerImage})`,          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />

      <div className="flex flex-col justify-center items-center lg:items-start md:items-start lg:pt-[10rem] pt-[5rem] px-[1rem] md:px-[4rem] lg:px-[6rem]">
        <div className="about-us pt-2">
          <span
            data-title={data?.data?.[titleKey]}
            className="font-[700] lg:text-[5rem] md:text-[5rem] text-[2.5rem] text-transparent relative tracking-[0.4rem]"
          >
            {data?.data?.[titleKey]}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Banner;
