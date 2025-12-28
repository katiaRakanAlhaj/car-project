import { Outlet } from "react-router-dom";
import Navbar from "../component/navbar/navbar";
import Footer from "../component/footer/footer";
import NavbarMobile from "../component/navbar/navbarMobile";
import useIsMobile from "../hooks/useIsMobile";
import FooterMobile from "../component/footer/footerMobile";
import useFetchData from "../hooks/useFetchData";
import ScrollToTop from "../component/scrollToTop";
function Wrapper() {
  const isMobile = useIsMobile(500);
  const { data: contactData, isLoading: contactLoading } = useFetchData("contact-info");
  const { data: footerData, isLoading: footerLoading } = useFetchData("footers");
  const { data: copyData, isLoading: copyLoading } = useFetchData("copy_write");
  const { data: countryData, isLoading: countryLoading } = useFetchData("countries");

  const combinedLoading = contactLoading || footerLoading || copyLoading || countryLoading;

  return (
    <div className="size-full relative">
      <ScrollToTop/>
      <div className="hidden lg:flex">
        <Navbar />
      </div>
      <div className="lg:hidden">
        <NavbarMobile />
      </div>
      <Outlet />
      {!combinedLoading && ( // Only render footer when not loading
        isMobile ? (
          <FooterMobile
            contactData={contactData}
            footerData={footerData}
            copyData={copyData}
            countryData={countryData}
          />
        ) : (
          <div className="footer-transition">
            <Footer
              contactData={contactData}
              footerData={footerData}
              copyData={copyData}
              countryData={countryData}
            />
          </div>
        )
      )}
    </div>
  );
}
export default Wrapper;
