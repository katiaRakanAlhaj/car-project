import DropOffBooking from "./drop-off-booking";
import PickUpBooking from "./pick-up-booking";

const DateBooking = ({
  onClose,
  selectedPickupPlaceName,
  selectedDropOffPlaceName,
  pickupDate,
  dropoffDate,
  onChange,
  pickupPlaceId,
  dropoffPlaceId,
  isSubmitted,
  showErrors,
  working_hours_from,
  working_hours_to,
  timezone
}) => {
  const handlePickupChange = (pickupData) => {
    console.log("Pickup Data:", pickupData); // Add this line

    onChange({ pickupData });
  };

  const handleDropoffChange = (dropoffData) => {
    onChange({ dropoffData });
  };
  return (
    <div className=" backdrop-blur-[50px] bg-[#FFFFFF]  rounded-lg py-2 px-4  ">
      <PickUpBooking
      timezone={timezone}
      working_hours_to={working_hours_to}
      working_hours_from={working_hours_from}
        showErrors={showErrors}
        isSubmitted={isSubmitted} // Pass down the submission state
        pickupPlaceId={pickupPlaceId}
        selectedPickupPlaceName={selectedPickupPlaceName}
        pickupDate={pickupDate}
        onChange={handlePickupChange}
      />
      <DropOffBooking
      timezone={timezone}
      working_hours_to={working_hours_to}
      working_hours_from={working_hours_from}
        showErrors={showErrors}
        isSubmitted={isSubmitted}
        dropoffPlaceId={dropoffPlaceId}
        selectedDropOffPlaceName={selectedDropOffPlaceName}
        dropoffDate={dropoffDate}
        onChange={handleDropoffChange}
      />
    </div>
  );
};
export default DateBooking;
