const CarBookButton = ({ onClick, buttonText, disabled }) => {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`bg-[#3DB73DCC] button lg:h-[3.5rem] text-[white] flex items-center justify-center text-center rounded-lg lg:mb-8 mb-20 w-full ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <p className="text-white font-[700] text-[1.4rem] leading-[2.8rem]">
          {buttonText}
        </p>
      </button>
    );
  };
  export default CarBookButton;