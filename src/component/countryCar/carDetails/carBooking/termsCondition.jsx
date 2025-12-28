import { useTranslation } from "react-i18next";
import useFetchData from "../../../../hooks/useFetchData";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";
import i18next from "i18next";
import Loader from "../../../loader/loader";
import terms from "../../../../assets/images/terms.jpg";
import { useNavigate } from "react-router-dom";

const TermsCondition = ({ onClose ,addMargin , addImage}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: termsCondition , isLoading:termsConditionLoading} = useFetchData("term-condition");
if(termsConditionLoading){
  return(
    <Loader/>
  )
}
  // Function to convert newline characters to <br />
  const formatContent = (content) => {
    return content.split("\n").map((line, index) => (
      <span key={index}>
        {line}
        <br />
      </span>
    ));
  };
  const isArabic = i18next.language == "ar";
  const handleBack = () => {
    if (onClose) {
      onClose(); // If there's a custom onClose prop, use it
    } else {
      navigate("/"); // Otherwise navigate to home page
    }
  };

  return (
    <>
      {addImage && <div className="w-full lg:h-[60svh] h-[40vh] relative">
        {/* Mobile background with gradient */}

          <div
            className="absolute bg-cover inset-0 -z-10 transition-all duration-700 block lg:hidden"
            style={{
              backgroundImage: `
                linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                url(${terms})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: 'center',
            }}
          />
           {/* Desktop background with gradient */}
                  <div
                    className="absolute bg-cover inset-0 -z-10 transition-all duration-700 hidden lg:block"
                    style={{
                      backgroundImage: `
                      linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 24, 47, 0.8) 72.59%),
                      linear-gradient(0.06deg, rgba(255, 255, 255, 0) 61.39%, #FFFFFF 98.6%),
                      url(${terms})`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                    }}
                  />
          <div className="flex flex-col justify-center items-center lg:items-start md:items-start lg:pt-[10rem] pt-[5rem] px-[1rem] md:px-[4rem] lg:px-[6rem]">
            <div className="about-us pt-2">
              <span
                className="font-[700] lg:text-[5rem] md:text-[5rem] text-[2.5rem] text-transparent relative tracking-[0.4rem]"
              >
              </span>
            </div>
          </div>
        </div>}
    <div className={`w-[100%] bg-white lg:px-[5rem] lg:py-[2rem] md:px-[4rem] px-[1rem] py-[1rem] ${addMargin ? 'mt-[7rem]' : ''}`}>
      <div className="flex py-2 items-center border-b">
        <div className="text-[1.2rem]">
          <icon>{isArabic ? <MdArrowForwardIos /> : <MdArrowBackIos />}</icon>
        </div>
        <p
          onClick={handleBack}
          className="text-[#525252] font-[700] text-[1rem] cursor-pointer"
        >
          {t("Back")}
        </p>
      </div>
      <h1 className="text-secondary font-[700] text-2xl">
        {t("Terms and Conditions")}
      </h1>
      <p className="mt-[2rem] text-primary text-lg">
        {t("By booking, you agree to the following terms")}
      </p>
      <div>
        {termsCondition?.data?.content &&
          formatContent(termsCondition.data.content)}
      </div>
    </div>
    </>
  );
};

export default TermsCondition;
