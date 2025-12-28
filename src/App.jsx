import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import Wrapper from "./wrapper/wrapper";
import Home from "./pages/home";
import About from "./pages/about";
import Country from "./pages/country";
import Tourism from "./pages/tourism";
import CountryCar from "./component/countryCar/countryCar";
import City from "./component/city/city";
import PlacesInCountry from "./component/Tourism/placesInCountry";
import RestaurantInCountry from "./component/Tourism/restaurantInCountry/resturantInCountry";
import { useRef, useState } from "react";
import { MyContext } from "./component/store";
import i18n from "./i18n";
import PaymentPopup from "./component/payment/paymentPopup";
import RetryPayment from "./component/payment/retryPayment";
import PrivacyPolicy from "./component/countryCar/carDetails/carBooking/privacyPolicy";
import TermsCondition from "./component/countryCar/carDetails/carBooking/termsCondition";
function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<Wrapper />}>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Country" element={<Country />} />
          <Route path="/Tourism" element={<Tourism />} />
          {/* <Route path="/countryCar" element={<CountryCar />} /> */}
          <Route
            path="/destinations/:countryId/:cityId/:destinationCategoryId"
            element={<RestaurantInCountry />}
          />
          <Route path="/countries/:countryId/cities" element={<City />} />
          {/* <Route path="/countries/:countryId/cities/:cityId/cars" element={<CountryCar />} /> */}
          <Route
            path="/cars/filter/:countryId/:cityId"
            element={<CountryCar />}
          />
          {/* Updated route */}
          <Route path="/destinationCategories" element={<PlacesInCountry />} />
          <Route path="/payment" element={<PaymentPopup />} />
          <Route path="/retryPayment" element={<RetryPayment />} />
          <Route path="/privacypolicy" element={<PrivacyPolicy addMargin={false} addImage = {true}/>} />
          <Route path="/termsandconditions" element={<TermsCondition addMargin={false} addImage = {true}/>} />
        </Route>
      </Route>
    )
  );
  const [language, setLanguage] = useState(false);
  const contactRef = useRef(null);
  const fontFamily =
    i18n.language === "ar" ? "Cairo, sans-serif" : "Poppins, sans-serif";
  return (
    <div style={{ fontFamily }} dir={i18n.language === "ar" ? "rtl" : "ltr"}>
      <MyContext.Provider
        value={{
          language,
          setLanguage,
          contactRef,
        }}
      >
        <RouterProvider router={router} />
      </MyContext.Provider>
    </div>
  );
}

export default App;
