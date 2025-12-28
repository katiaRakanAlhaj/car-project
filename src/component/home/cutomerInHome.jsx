import React, { useState, useEffect } from "react";
import "./home-style.css";
import { IoIosArrowDown, IoMdStar } from "react-icons/io";
import useFetchData from "../../hooks/useFetchData";
import useIsMobile from "../../hooks/useIsMobile";
import { useTranslation } from "react-i18next";

function CustomerInHome({ homeData }) {
  const { data: reviewData } = useFetchData("reviews");
  const [expandedReviews, setExpandedReviews] = useState({});
  const [visibleRows, setVisibleRows] = useState(1);
  const [cardsPerRow, setCardsPerRow] = useState(3);
  const isMobile = useIsMobile(500);

  // Update cards per row based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) { // Mobile
        setCardsPerRow(1);
      } else if (window.innerWidth < 1024) { // Tablet
        setCardsPerRow(2);
      } else { // Desktop
        setCardsPerRow(3);
      }
    };

    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate total rows needed
  const totalRows = Math.ceil(reviewData.data?.length / cardsPerRow);
  
  // Function to toggle review expansion
  const toggleExpand = (reviewId) => {
    setExpandedReviews((prev) => ({
      ...prev,
      [reviewId]: !prev[reviewId],
    }));
  };

  // Function to get first 30 words
  const getFirst30Words = (text) => {
    if (!text) return "";
    const words = text.split(" ");
    return words.slice(0, 20).join(" ") + (words.length > 20 ? "..." : "");
  };

  // Function to show more rows
  const showMoreRows = () => {
    setVisibleRows((prev) => Math.min(prev + 1, totalRows));
  };

  // Get the reviews to display based on visible rows
  const visibleReviews = reviewData.data?.slice(0, visibleRows * cardsPerRow) || [];
const {t} = useTranslation();
  return (
    <div
      style={{
        background: "linear-gradient(180deg, #006FD6 0%, #003A70 100%)",
      }}
      className={`w-full lg:h-[100%] py-10 mt-[4rem] px-4 sm:px-6 ${
        !isMobile ? "serv-clip" : ""
      }`}
    >
      <h1 className="text-center pt-20 text-white font-bold text-3xl sm:text-4xl">
        {homeData?.data?.section_title_review}
      </h1>
      <p className="text-center w-full text-white font-normal text-[1.1rem] sm:text-2xl container mx-auto pt-6 px-4">
        {homeData?.data?.section_content_review}
      </p>
      
      {/* Grid Container */}
      <div className="mx-auto container px-4 sm:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-10 mt-6">
          {visibleReviews.map((review) => (
            <div
              key={review.id}
              className="max-h-[15rem] scroll overflow-x-hidden overflow-y-auto w-full bg-[#6B9AC580] border border-white border-opacity-50 rounded-lg p-6 relative"
            >
              <div className="lg:flex justify-between items-center gap-x-2">
                <div className="flex items-center gap-x-2">
                  <img
                    className="w-12 h-12 object-cover border border-[#3DB73D] rounded-full"
                    src={review.userimage}
                    alt={review.username}
                  />
                  <p className="font-[700] text-white text-[0.8rem] truncate">
                    {review.username}
                  </p>
                </div>
                <div className="flex items-center gap-x-2">
                  <div className="text-[#FFC400] text-2xl flex">
                    {Array.from({ length: review.stars }, (_, i) => (
                      <IoMdStar key={i} />
                    ))}
                    {Array.from({ length: 5 - review.stars }, (_, i) => (
                      <IoMdStar key={i + review.stars} className="text-white" />
                    ))}
                  </div>
                  <span className="text-white font-bold text-[0.8rem]">
                    ({review.stars})
                  </span>
                </div>
              </div>
              <p className="text-[1.1rem] text-white font-normal mt-4">
                {expandedReviews[review.id]
                  ? review.description
                  : getFirst30Words(review.description)}
              </p>
              {review.description.split(" ").length > 20 && (
                <button
                  onClick={() => toggleExpand(review.id)}
                  className="text-blue-300 hover:text-blue-100 mt-2"
                >
                  {/* {expandedReviews[review.id] ? t('Read Less') : t('Read More')} */}
                </button>
              )}
            </div>
          ))}
        </div>
        
        {/* Show "See more" button only if there are more rows to show */}
        {visibleRows < totalRows && (
          <div className="flex justify-center items-center mt-8">
            <button 
              onClick={showMoreRows}
              className="w-full sm:w-[14rem] bg-[#FFFFFF33] h-[2.7rem] text-white flex items-center justify-center rounded"
            >
              {t('See More')}
              <IoIosArrowDown className="ml-2" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CustomerInHome;