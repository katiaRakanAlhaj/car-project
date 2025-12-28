import TitleText from "./titleText";
import useFetchData from "../../hooks/useFetchData";
import useIsMobile from "../../hooks/useIsMobile";
import i18next from "i18next";

const AboutComponent = ({aboutData}) => {
  const isMobile = useIsMobile(); 
  // const { data: aboutData } = useFetchData("about");

  // Extract first images
  const firstImages = aboutData?.data?.first_image.map(image => image.image_url) || [];
  const secondImages = aboutData?.data?.second_image.map(image => image.image_url) || [];

  return (
    <div>
      <div className="container mx-auto mt-20">
        <div>
          <TitleText
            key={aboutData?.data?.id}
            Title={aboutData?.data?.first_title}
            title={aboutData?.data?.first_sub_title}
            description={aboutData?.data?.first_description}
            images={firstImages} // Pass entire array of URLs for first images
            dir={i18next.language == "ar"?"rtl":"ltr"}
          />
          <TitleText
            key={aboutData?.data?.id + "-second"} // Ensure unique key
            Title={aboutData?.data?.second_title}
            title={aboutData?.data?.second_sub_title}
            description={aboutData?.data?.second_description}
            images={secondImages} // Pass entire array of URLs for second images
            dir={i18next.language == "ar"?"ltr":"rtl"}
            marginTop={"18rem"} // Conditional marginTop based on isMobile
          />
        </div>
      </div>
    </div>
  );
};

export default AboutComponent;