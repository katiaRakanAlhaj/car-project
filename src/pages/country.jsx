import { useState } from "react";
import CountryInHome from "../component/home/countryInHome";
import HHelmet from "../component/helmet/helmet";
import useFetchData from "../hooks/useFetchData";
import Loader from "../component/loader/loader";
import useLoaderScroll from "../hooks/useLoaderScroll";
import ScrollToTop from "../component/scrollToTop";
import Banner from "../component/imageBanner/imageBanner";
import { SiOpslevel } from "react-icons/si";
import ErrorMessage from "../component/errorMessage";
const Country = () => {
  const { data: countryData, isLoading: countryDataLoading , error:countryDataError } =
    useFetchData("countries");
  const { data: countryCoverData, isLoading: countryCoverDataLoading , error:countryCoverDataError} =
    useFetchData("countryCover");
  const [showBackgroundText, setShowBackgroundText] = useState(false);
  const combinedLoading = countryDataLoading || countryCoverDataLoading;
  useLoaderScroll(combinedLoading);
  if (combinedLoading) return <Loader />;
  const hasError = countryDataError || countryCoverDataError;
    const handleRetry = ()=> {
      window.location.reload();
    }
      if (hasError) {
        return (
          <ErrorMessage/>
        );
      }
    
  return (
    <>
      <HHelmet pageKey="countries" />
      <ScrollToTop />
      <div>
        <Banner data={countryCoverData} />
        <CountryInHome
          showBackgroundText={showBackgroundText}
          countryData={countryData}
        />
      </div>
    </>
  );
};
export default Country;
