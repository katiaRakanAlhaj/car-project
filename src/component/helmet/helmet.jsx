import carLogo from "../../assets/images/logo1.png";
import { Helmet } from "react-helmet";
import useFetchData from "../../hooks/useFetchData";
const HHelmet = ({pageKey})=>{
  const { data: metaData } = useFetchData("meta");
  const pageMeta = metaData ? metaData?.data?.find(item => item.key === pageKey) : null;

    return(
      <Helmet>
      <title>{pageMeta ? pageMeta.meta_title : ""}</title>
      <link rel="icon" href={carLogo} type="image/png" />
      </Helmet>
    )
}
export default HHelmet;