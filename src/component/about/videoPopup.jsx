import React from "react";

const VideoPopup = ({ isOpen, videoData, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center ">
      <div className="relative w-full h-full">
        <iframe
          className="w-full h-full"
          src={videoData?.data.video}
          title="YouTube video"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
        <button
          className="absolute top-4 right-4 text-white text-2xl rounded-full p-1"
          onClick={onClose}
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default VideoPopup;