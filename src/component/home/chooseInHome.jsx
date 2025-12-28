import useFetchData from "../../hooks/useFetchData";
const ChooseInHome = ({homeData}) => {
  const {data:cardData} = useFetchData("cards");
  // const { data: homeData } = useFetchData("/home");
  return (
    <div className="container mx-auto mt-[3rem]">
      <h1 className="text-[#333333] text-[2.5rem] font-[700]">
        {homeData?.data?.section_title_chooseUs}
      </h1>
      <p className="text-[#333333] text-[1.1rem] font-[400]">
        {homeData?.data?.section_content_chooseUs}
      </p>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-12">
        {cardData.data?.map((card) => (
          <div className="box group" key={card.id}>
            <div className="flex gap-x-2">
              <div
                style={{ border: "solid 1px #3DB73D" }}
                className="w-[2.8rem] relative h-[2.6rem] rounded-full flex justify-center items-center"
              >
                <div className="w-[2.3rem] top-[0.5px] left-0 bottom-[0.5px] absolute h-[2.4rem] rounded-full bg-[#BCFFBC] flex items-center justify-center text-center">
                  <img className="text-[1.3rem] text-secondary" src = {card.icon}/>
                </div>
              </div>
              <div>
                <p className="hover:text-white transition-all duration-1000 text-[1.5rem] font-[700] text-[#333333]">
                  {card.title}
                </p>
              </div>
            </div>
            <p className="font-[400] w-full text-[1.1rem] text-[#333333] mt-[0.5rem]">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseInHome;
