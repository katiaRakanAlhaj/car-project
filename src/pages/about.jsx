import AboutComponent from "../component/about/aboutComponent";
import AboutVideoComponent from "../component/about/aboutVideoComponent";
import ChooseInHome from "../component/home/chooseInHome";
import HHelmet from "../component/helmet/helmet";
import useFetchData from "../hooks/useFetchData";
import Loader from "../component/loader/loader";
import useLoaderScroll from "../hooks/useLoaderScroll";
import useIsMobile from "../hooks/useIsMobile";
import AboutVideoComponentMobile from "../component/about/aboutVideoComponentMobile";
import ScrollToTop from "../component/scrollToTop";
import Banner from "../component/imageBanner/imageBanner";
import { SiOpslevel } from "react-icons/si";
import ErrorMessage from "../component/errorMessage";
const About = () => {
  const isMobile = useIsMobile(768); 
  const { data: aboutData, isLoading: aboutDataLoading , error:aboutDataError } =
    useFetchData("about");
  const { data: homeData ,error:homeDataError} = useFetchData("home");

  useLoaderScroll(aboutDataLoading);
  if (aboutDataLoading) return <Loader />;
const hasError = homeDataError || aboutDataError;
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
      <HHelmet pageKey="about"/>
      <ScrollToTop/>
      <div>
          <Banner data={aboutData} />
        <AboutComponent aboutData={aboutData} />
       {isMobile? (<AboutVideoComponentMobile aboutData={aboutData} />) :  (<AboutVideoComponent aboutData={aboutData} />)}
        <ChooseInHome homeData={homeData} />
      </div>
    </>
  );
};
export default About;
