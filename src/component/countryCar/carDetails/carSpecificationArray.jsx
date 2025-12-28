// Importing images for car specifications
import power from "../../../assets/images/gearBox.png";
import engine from "../../../assets/images/engine.png";
import manufacture from "../../../assets/images/manufacture.png";
import audio from "../../../assets/images/audio.png";
import seat from "../../../assets/images/seat.png";
import drive from "../../../assets/images/drive.png";
import airbags from "../../../assets/images/airbags.png";
import tank from "../../../assets/images/tank.png";
import airConditioning from "../../../assets/images/airCondition.png";
import roof from "../../../assets/images/roof.png";
import ABS from "../../../assets/images/ABS.png";
import EBD from "../../../assets/images/EBD.png";
import ESP from "../../../assets/images/esp.png";
import control from "../../../assets/images/control.png";
import parking from "../../../assets/images/parking.png";
import camera from "../../../assets/images/camera.png";
import fuel from "../../../assets/images/fuel.png";
import wheel from "../../../assets/images/wheel.png";
import consumption from "../../../assets/images/consum.png";
import interior from "../../../assets/images/interior.png";
import window from "../../../assets/images/window.png";

// Function to map car specifications to a simplified object
export const mapCarSpecifications = (car) => ({
  // gearbox: car.sp_gearbox,
  // engine: car.sp_engine,
  // yearOfManufacture: car.sp_year_of_manufactore,
  audio: car.audio,
  // numberOfSeats: car.number_of_seats,
  // drive: car.drive,
  // airbags: car.airbags,
  airConditioning: car.air_conditioning,
  power: car.power,
  roof: car.roof,
  tank: car.tank,
  fuel: car.fuel,
  wheelSide: car.wheel_side,
  consumption: car.consumption,
  interior: car.interior,
  powerWindows: car.power_windows,
  cruiseControl: car.cruise_control,
  parkingAssist: car.parking_assist,
  rearViewCamera: car.rear_view_camera,
});

// Array of specification keys with corresponding labels and images
export const specificationKeys = [
  // { label: "Gearbox", key: "gearbox", image: power },
  // { label: "Engine", key: "engine", image: engine },
  // { label: "Year of Manufacture", key: "yearOfManufacture", image: manufacture },
  { label: "Audio", key: "audio", image: audio },
  // { label: "Number of Seats", key: "numberOfSeats", image: seat },
  // { label: "Drive", key: "drive", image: drive },
  // { label: "Airbags", key: "airbags", image: airbags },
  { label: "Air Conditioning", key: "airConditioning", image: airConditioning },
  { label: "Roof", key: "roof", image: roof },
  { label: "Tank", key: "tank", image: tank },
  { label: "Fuel", key: "fuel", image: fuel },
  { label: "Wheel Side", key: "wheelSide", image: wheel },
  { label: "Consumption", key: "consumption", image: consumption },
  { label: "Interior", key: "interior", image: interior },
  { label: "Power Windows", key: "powerWindows", image: window },
  { label: "ABS", key: "abs", image: ABS },
  { label: "EBD", key: "ebd", image: EBD },
  { label: "ESP", key: "esp", image: ESP },
  { label: "Cruise Control", key: "cruiseControl", image: control },
  { label: "Parking Assist", key: "parkingAssist", image: parking },
  { label: "Rear View Camera", key: "rearViewCamera", image: camera },
];