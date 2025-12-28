import React, { useContext, useEffect } from "react";
import ChooseInHome from "../component/home/chooseInHome";
import Contact from "../component/home/contact";
import CountryInHome from "../component/home/countryInHome";
import CustomerInHome from "../component/home/cutomerInHome";
import HHelmet from "../component/helmet/helmet";
import useFetchData from "../hooks/useFetchData";
import Loader from "../component/loader/loader";
import useLoaderScroll from "../hooks/useLoaderScroll";
import ImageHomeMobile from "../component/home/imageHomeMobile"; // Import mobile version
import ImageHome from "../component/home/imageHome"; // Import desktop version
import useIsMobile from "../hooks/useIsMobile";
import { useLocation } from "react-router-dom";
import { MyContext } from "../component/store";
import ScrollToTop from "../component/scrollToTop";
import { SiOpslevel } from "react-icons/si";
import ErrorMessage from "../component/errorMessage";

const Home = () => {
  const {
    data: homeData,
    isLoading: homeDataLoading,
    error: homeDataError,
  } = useFetchData("home");
  const {
    data: countryData,
    isLoading: countryDataLoading,
    error: countryDataError,
  } = useFetchData("countries");
  const { data: contactForm, isLoading: contactDataLoading } =
    useFetchData("contact_form");
  const combinedLoading = homeDataLoading || countryDataLoading;
  useLoaderScroll(combinedLoading);
  const hasError = homeDataError || countryDataError;

  // Use the custom hook to determine if the screen is mobile
  const isMobile = useIsMobile(768); // You can adjust the breakpoint if needed

  const location = useLocation();
  const { contactRef } = useContext(MyContext);

  if (location.hash === "#contact") {
    contactRef?.current?.scrollIntoView({
      behavior: "smooth",
    });
  }

  if (combinedLoading) {
    return <Loader />;
  }
  // if(error){
  //   return(
  //     <
  //   )
  // }
  const handleRetry = () => {
    window.location.reload();
  };
  if (hasError) {
    <ErrorMessage />;
  }

  return (
    <>
      <HHelmet pageKey="home" />
      <ScrollToTop />
      <div>
        {isMobile ? (
          <ImageHomeMobile homeData={homeData} countryData={countryData} />
        ) : (
          <ImageHome homeData={homeData} countryData={countryData} />
        )}
        <CountryInHome countryData={countryData} />
        <ChooseInHome homeData={homeData} />
        <CustomerInHome homeData={homeData} />
        <Contact contactForm={contactForm} />
      </div>
    </>
  );
};

export default Home;
