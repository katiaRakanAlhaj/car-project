import i18next from "i18next";
import React from "react";

const TitleText = ({ Title, title, description, images, dir,marginTop }) => {
  const textAlignment =
  i18next.language === "ar"
    ? dir === "rtl"
      ? "text-start"
      : "text-end"
    : dir === "ltr"
    ? "text-start"
    : "text-end"; 
  return (
    <div dir={dir ?? "ltr"} className="grid lg:grid-cols-12 md:grid-cols-12 grid-cols-1" style = {{marginTop}}>
      <div className={`${textAlignment} lg:col-span-7 md:col-span-7 w-[90%] mb-20 col-span-full`}>
        <h1 className="lg:text-[1.4rem] font-[700] text-secondary leading-8">{Title}</h1>
        <h3 className="lg:text-[2rem] md:text-[0.8rem] font-[700] leading-[3rem]">{title}</h3>
        <p className="lg:text-[1.1rem] md:text-[0.8rem]  font-[400] leading-[1.8rem] text-[#333333]">{description}</p>
      </div>
      <div className="relative lg:col-span-5 md:col-span-5 col-span-full">
        {images.map((image, index) => (
          <img 
            key={index} // Use index as key for simplicity; consider a unique identifier if available
            src={image} 
            alt={`Image ${index + 1}`} 
            className={`absolute ${index === 0 ? 'top-0' : 'lg:top-[8rem]'} left-0 w-[100%] h-${index === 0 ? '100%' : '80%'} object-contain z-${index === 0 ? '0' : '10'} lg:w-[100%] md:w-[100%] w-[100%]`} 
          />
        ))}
      </div>
    </div>
  );
};

export default TitleText;