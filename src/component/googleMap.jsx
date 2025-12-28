import React, { useState, useCallback } from "react";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const MapComponent = ({ onAddressSelect, defaultCenter }) => {
  const [map, setMap] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [markerPosition, setMarkerPosition] = useState(null);
  const [address, setAddress] = useState("");

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: "AIzaSyA_BfAb8h5Ezv_m5PEaE6A3iIU0Xwav4vs", // Replace with your actual API key
  });

  const onMapClick = useCallback(async (event) => {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();

    setMarkerPosition({ lat, lng });
    setSelectedLocation({ lat, lng });

    // Reverse geocode to get address
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === "OK" && results[0]) {
        setAddress(results[0].formatted_address);
        onAddressSelect(results[0].formatted_address);
      }
    });
  }, []);

  const onMapLoad = useCallback((map) => {
    setMap(map);
  }, []);

  return isLoaded ? (
    <div className="map-container">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={defaultCenter || { lat: 25.276987, lng: 55.296249 }} // Default to Dubai coordinates
        zoom={12}
        onClick={onMapClick}
        onLoad={onMapLoad}
      >
        {markerPosition && <Marker position={markerPosition} />}

        {selectedLocation && address && (
          <InfoWindow
            position={selectedLocation}
            onCloseClick={() => setSelectedLocation(null)}
          >
            <div>
              <p>{address}</p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  ) : (
    <div>Loading Google Maps...</div>
  );
};

export default MapComponent;
