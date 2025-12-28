import CountryInTourism from "../component/Tourism/countryInTourism";
import TourismComponent from "../component/Tourism/tourismComponent";
import HHelmet from "../component/helmet/helmet";
import useFetchData from "../hooks/useFetchData";
import Loader from "../component/loader/loader";
import useLoaderScroll from "../hooks/useLoaderScroll";
import ScrollToTop from "../component/scrollToTop";
import Banner from "../component/imageBanner/imageBanner";
import { SiOpslevel } from "react-icons/si";
import ErrorMessage from "../component/errorMessage";
const Tourism = () => {
  const { data: tourismData, isLoading: toursimDataLoading , error:tourismDataError } =
    useFetchData("tourism");
  const { data: countryData, isLoading: countryDataLoading ,error:countryDataError} =
    useFetchData("countries");
  const combinedLoading = toursimDataLoading || countryDataLoading;
  useLoaderScroll(combinedLoading);
  if (combinedLoading) return <Loader />;
  const hasError = tourismDataError || countryDataError;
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
      <HHelmet pageKey="tourism"/>
      <ScrollToTop/>
      <div>
        <Banner data={tourismData}/>
        <TourismComponent tourismData={tourismData} />
        <CountryInTourism countryData={countryData} />
      </div>
    </>
  );
};
export default Tourism;
