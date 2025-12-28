import paymentImage from "../../assets/images/paymentImage.png";
import car from "../../assets/images/car price.png";
import { useNavigate, useSearchParams } from "react-router-dom";
import useFetchData from "../../hooks/useFetchData";
import { useEffect } from "react";
import useLoaderScroll from "../../hooks/useLoaderScroll";
import Loader from "../loader/loader";
import { useTranslation } from "react-i18next";

const RetryPayment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const { t } = useTranslation();
  const { data: paymentData, isLoading: paymentDataLoading } = useFetchData(
    `order-details?session_id=${sessionId}`
  );
  const countryId = paymentData?.booking?.car?.country_id; // Get country_id from API
  const cityId = paymentData?.booking?.car?.city_id;
  useEffect(() => {
    console.log("Page ID changed:", sessionId);
  }, [sessionId]);
  const carImageUrl = paymentData?.booking?.car?.images[0]?.image_url;
  const paymentUrl = paymentData?.payment_url; // Extract payment_url from the response
  useLoaderScroll(paymentDataLoading);
  if (paymentDataLoading) {
    return <Loader />;
  }
  const handleRetryPayment = () => {
    navigate(`/cars/filter/${countryId}/${cityId}`);
  };

  return (
    <div>
      <div className="w-full md:h-[60svh] relative">
        {/* Mobile background with gradient */}{" "}
        <div
          className="absolute inset-0 bg-cover -z-10 transition-all duration-700 hidden lg:block"
          style={{
            backgroundImage: `
               linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
               linear-gradient(0.06deg, rgba(255, 255, 255, 0) 61.39%, #FFFFFF 98.6%),
               url(${paymentImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Desktop background with gradient */}
        <div
          className="absolute bg-cover inset-0 -z-10 transition-all duration-700 hidden lg:block"
          style={{
            backgroundImage: `
                    linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                    linear-gradient(0.06deg, rgba(255, 255, 255, 0) 61.39%, #FFFFFF 98.6%),
                    url(${paymentImage})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div className="flex flex-col justify-center items-start pt-[10rem] px-[1rem] md:px-[4rem] lg:px-[6rem]">
          <div className="about-us pt-2">
            <span
              data-title={"Invoice"}
              className="font-[700] lg:text-[5rem] md:text-[5rem] text-[2rem]  text-transparent relative tracking-[0.4rem]"
            >
              {"Invoice"}
            </span>
          </div>
        </div>
      </div>
      <div className="container mx-auto">
        <h1 className="text-center mt-[3rem] text-[#FF0000] font-[700] text-[1.5rem]">
          {t("Payment error please try again")}
        </h1>
        <h1 className="text-center flex items-center text-[#333333] font-[400] text-[1.2rem] justify-center">
          <div className="w-[50%]">{t("PaymentError")}</div>
        </h1>
        <div className="w-[100%]  bg-[#F9FAFC] px-10 py-4 mt-[2rem]">
          <div className="flex justify-between">
            <div>
              <p className="text-secondary text-[1.8rem] font-[600]">
                Car Renterz
              </p>
            </div>
          </div>
          <div className="w-[100%] lg:h-[100%] bg-white">
            <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-x-24 py-6">
              <div className="flex flex-col">
                {carImageUrl && (
                  <img
                    className="w-[14rem] h-[10rem] mb-[2.5rem]"
                    src={carImageUrl}
                    alt="Car"
                  />
                )}
                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  <span className="text-[#5E6470] font-[500] text-nowrap">
                    {t("site owner phone")}:
                  </span>
                  {paymentData?.site_owner_phone}
                </p>
                <p className="text-[#1A1C21] font-[700] text-[1rem] text-nowrap">
                  <span className="text-[#5E6470] font-[500]">
                    {t("owner phone")}:
                  </span>
                  {paymentData?.booking?.owner_phone}
                </p>
              </div>

              <div>
                <p className="text-[#333333] font-[700] text-[1.8rem]">
                  {paymentData?.booking?.car?.brand?.name} {/* Car Brand */}
                </p>
                <p className="text-[#5E6470] font-[500] text-[1rem]">
                  {t("Billed to")}
                </p>
                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  {paymentData?.booking?.customer?.name} {/* Customer Name */}
                </p>
                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  <span className="text-[#5E6470] font-[500]">
                    {t("Email")}:
                  </span>
                  {paymentData?.booking?.customer?.email}
                  {/* Customer Address */}
                </p>

                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  <span className="text-[#5E6470] font-[500] text-nowrap">
                    {t("Phone Number")}
                  </span>
                  {paymentData?.booking?.customer?.["Phone number"]}
                </p>
                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  <span className="text-[#5E6470] font-[500] text-nowrap">
                    {t("Birth Date")}:
                  </span>
                  {paymentData?.booking?.customer?.Birthdate}{" "}
                  {/* Customer Address */}
                </p>
              </div>
              <div>
                <p className="text-[#5E6470] text-[1rem] font-[500]">
                  {t("Pickup Date")}
                </p>
                <p className="text-[#1A1C21] text-[1rem] font-[600]">
                  {paymentData?.booking?.pickup_date}
                </p>
                <p className="text-[#5E6470] text-[1rem] font-[500] mt-[1rem]">
                  {t("Dropoff Date")}
                </p>
                <p className="text-[#1A1C21] text-[1rem] font-[600]">
                  {paymentData?.booking?.dropoff_date}
                </p>
                <p className="font-[500] text-[#5E6470] text-[1rem] mt-[1rem]">
                  {t("Duration")}
                </p>
                <p className="font-[600] text-[#1A1C21] text-[1rem]">
                  {paymentData?.booking?.duration} {t("days")}
                </p>
              </div>
              <div className="flex flex-col">
                <p className="text-[#5E6470] text-[1rem] font-[500]">
                  {t("Pickup Time")}
                </p>
                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  {paymentData?.booking?.pickup_time}
                </p>
                <p className="text-[#5E6470] text-[1rem] font-[500] mt-[3.5rem]">
                  {t("Dropoff Time")}
                </p>
                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  {paymentData?.booking?.dropoff_time}
                </p>
              </div>
              <div className="flex flex-col">
                <p className="text-[#5E6470] text-[1rem] font-[500]">
                  {t("Pickup Address")}
                </p>
                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  {paymentData?.booking?.pickup_address}
                </p>
                <p className="text-[#5E6470] text-[1rem] font-[500] mt-[3.5rem]">
                  {t("Dropoff Address")}
                </p>
                <p className="text-[#1A1C21] font-[700] text-[1rem]">
                  {paymentData?.booking?.dropoff_address}
                </p>
              </div>
            </div>

            <div class="relative overflow-x-auto">
              <table class="w-full mt-[2rem] text-sm text-left rtl:text-right text-gray-500">
                <thead class="text-xs text-gray-700  bg-gray-50">
                  <tr>
                    <th scope="col" class="px-6 py-3 text-[#5E6470]">
                      {t("Car Name")}
                    </th>
                    <th scope="col" class="px-6 py-3 text-[#5E6470]">
                      {t("Insurance Type")}
                    </th>
                    <th scope="col" class="px-6 py-3 text-[#5E6470]">
                      {t("Booking Percentage")}
                    </th>
                    <th scope="col" class="px-6 py-3 text-[#5E6470]">
                      {t("When You Receive The Car")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="bg-white border-b border-gray-200">
                    <th
                      scope="row"
                      class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                    >
                      {paymentData?.booking?.car?.brand?.name} {/* Car Brand */}
                    </th>
                    <td class="px-6 py-4">
                      {paymentData?.booking?.insurance?.insurance_type}{" "}
                      {/* Insurance Type */}
                    </td>
                    <td class="px-6 py-4">
                      {paymentData?.site_owner_percentage}
                    </td>
                    <td class="px-6 py-4">
                      {paymentData?.car_owner_percentage}
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-[0.5rem] font-[600] text-[#1A1C21]">
                {t("Thanks for the business")}
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={handleRetryPayment} // Call the retry function on click
            style={{
              background: "linear-gradient(90deg, #3DB73D 0%, #1B511B 100%)",
            }}
            className="font-[700]  text-white w-[10rem] h-[2rem] rounded-full"
          >
            {t("Try Again")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RetryPayment;
