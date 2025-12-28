import React from "react";
import useFetchData from "../../hooks/useFetchData";
const TourismComponent = ({tourismData}) => {
// const {data:tourismData} = useFetchData("tourism");
  return (
    <div className="container mx-auto lg:mt-[2rem] mt-[-3rem]">
 
        <div className="grid lg:grid-cols-12 grid-cols-2 gap-x-11">
          <div className="lg:col-span-7 col-span-full mt-[8rem]">
            <h1 className="font-[700] text-[1.4rem] text-secondary leading-8">{tourismData?.data?.main_title}</h1>
            <p className="text-[2.3rem] font-[700] leading-[3rem]">{tourismData.main_sub_title}</p>
            <p className="text-[1.1rem] font-[400] leading-[1.8rem] text-[#333333]">{tourismData?.data?.main_description}</p>
          </div>
          <div className="lg:col-span-5 col-span-full">
            <img
              className="w-full h-[35rem] object-cover"
              src={tourismData?.data?.main_image}
            />
          </div>
        </div>
   
    </div>
  );
};

export default TourismComponent;
