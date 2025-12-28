import { useState } from "react";
import { FaPlay } from "react-icons/fa";
import imageVideo from "../../assets/images/man.jpeg";
import VideoPopup from "./videoPopup";
import ellipse from "../../assets/images/ellipse2.png";
import ellipse1 from "../../assets/images/ellipse.png";
import useFetchData from "../../hooks/useFetchData";

const AboutVideoComponentMobile = ({aboutData}) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

// const {data:aboutData} = useFetchData("about");
  const handlePlayClick = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #006FD6 0%, #003A70 100%)",
      }}
      className="w-full lg:h-[108vh]   mt-[25rem]"
    >
        <div className="container mx-auto text-center" key={aboutData?.data?.id}>
          <h1 className="text-white pt-[5rem] font-[400] leading-9 text-[1.5rem]">
            {aboutData?.data?.video_title}
          </h1>
          <p className="text-white font-[700] text-[2.2rem]">
            {aboutData?.data?.video_description}
          </p>
          <div className="relative w-full h-[75svh] pt-[1.5rem]">
            <img
              className="transition-all w-[100%] rounded-xl h-full bg-cover"
              src={aboutData?.data?.video_image}
              alt="Background"
            />
            <div className="absolute w-full h-full rounded-lg inset-0 bg-[linear-gradient(180deg,rgba(0,6,11,0)_0%,#000204_100%)]" />
            <h1 className="absolute top-[39%] left-[46%]">
              <div className="relative">
                <img
                  src={ellipse}
                  className="w-[4rem] h-[4rem] relative flex justify-center items-center"
                />
            
                <div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[4rem] h-[4rem] bg-[#03CE03] rounded-full flex justify-center items-center cursor-pointer"
                  onClick={handlePlayClick} // Open the popup when clicked
                >
                  <div className="text-[#D9D9D9] text-[1.5rem]">
                    <FaPlay />
                  </div>
                </div>
              </div>
            </h1>
            <VideoPopup
              isOpen={isPopupOpen}
              videoData={aboutData}
              onClose={handleClosePopup}
            />
          </div>
        </div>

    </div>
  );
};

export default AboutVideoComponentMobile;
