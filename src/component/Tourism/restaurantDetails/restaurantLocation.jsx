const RestaurantLocation = ({ restaurant }) => {
  return (
    <div className="bg-white md:h-[46vh] h-auto overflow-y-auto overflow-x-auto scroll2 p-4 rounded-lg">
      <iframe
        src={restaurant?.location}
        aria-hidden="false"
        tabIndex="0"
        width="100%"
        height="400"
        allowFullScreen={true}
        loading="lazy"
        className="w-full h-[20rem] md:h-[35rem] mt-[1rem]"
      ></iframe>
    </div>
  );
};

export default RestaurantLocation;
