import { FaCreditCard } from "react-icons/fa";
import image from "../../../assets/images/mastercard.png";

// Sample card types (you can add more images if needed)
const cardtypes = [
  { image: image },
  { image: image },
  { image: image },
  { image: image },
  { image: image },
];

const CarPayment = ({ selectedCar }) => {
  return (
    <div className="h-[20%] mt-4 bg-[#FFFFFF] rounded-lg py-2 px-4">
      <div className="grid md:grid-cols-2">
        <div className="flex-col text-center mt-[1rem] items-center">
          {/* Display selected car's image and make */}
          <img
            className="w-[100%]"
            src={selectedCar.images?.[0]?.image_url || image} // Default image if not available
            alt={`${selectedCar.make} ${selectedCar.model}`}
          />
          <p className="font-[700] text-[#333333] text-[1.8rem] leading-[2.8rem]">
            {selectedCar?.brand?.name}
          </p>
        </div>
        <div className="flex flex-col items-center space-y-2">
          <h1 className="text-[#000000] font-[700] text-[1.2rem] leading-[1.8rem]">
            Secure bank card payment
          </h1>
          <p className="text-[#333333] text-center font-[400] text-[1.2rem] leading-[1.8rem]">
            Amount:<span className="font-[700] text-[#006FD6]"> {parseFloat(selectedCar.price_per_day) * 14}€</span> {/* Calculate total based on rental period */}
          </p>
          <div className="relative w-[65%]">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              <FaCreditCard />
            </span>
            <input
              className="shadow appearance-none border rounded w-full py-2 pl-8 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="cardNumber"
              type="text"
              placeholder="Card number"
            />
          </div>
          <button className="w-[65%] h-[2.5rem] rounded-lg bg-secondary button">
            <p className="text-[#FFFFFFCC] font-[700] text-[1.2rem] leading-[1.8rem]">
              Pay Now
            </p>
          </button>
          <h1 className="text-[1rem] leading-[1.3rem] text-[#525252] font-[700]">
            Card types
          </h1>
          <div className="w-[65%] flex space-x-2">
            {cardtypes.map((cardtype, index) => (
              <div
                key={index}
                className="w-[2.8rem] h-[1.3rem] bg-white flex items-center justify-center"
              >
                <img
                  className="w-[2rem] h-[1rem] rounded-full"
                  src={cardtype.image}
                  alt="Card Type"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarPayment;