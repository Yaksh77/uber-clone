import React from "react";
import { FaLocationDot, FaUser } from "react-icons/fa6";

function LookingForDriver({
  selectedRide,
  pickup,
  destination,
  setWaitingForDriver,
}) {
  if (!selectedRide) return null;

  return (
    <div className="bg-white rounded-t-3xl h-[85vh] flex flex-col shadow-2xl">
      {/* Loader */}
      <div className="flex justify-center pt-6">
        <div className="h-12 w-12 rounded-full border-4 border-gray-300 border-t-black animate-spin"></div>
      </div>

      {/* Status Text */}
      <h3 className="text-xl font-semibold text-center mt-4">
        Looking for a driver
      </h3>
      <p className="text-sm text-gray-500 text-center mt-1">
        Finding the best nearby driver for you
      </p>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 mt-6">
        {/* Locations */}
        <div className="space-y-4 mb-6">
          <div className="flex items-start gap-3">
            <FaLocationDot className="text-green-600 mt-1" />
            <p className="text-sm font-medium">{pickup}</p>
          </div>
          <div className="flex items-start gap-3">
            <FaLocationDot className="text-red-600 mt-1" />
            <p className="text-sm font-medium">{destination}</p>
          </div>
        </div>

        {/* Ride Info */}
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <img
            src={selectedRide.img}
            alt={selectedRide.name}
            className="h-16"
          />

          <div className="flex-1">
            <h4 className="font-semibold flex items-center gap-2">
              {selectedRide.name}
              <span className="flex items-center text-sm text-gray-600 gap-1">
                <FaUser /> {selectedRide.capacity}
              </span>
            </h4>
            <p className="text-xs text-gray-500">{selectedRide.desc}</p>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-600">{selectedRide.time}</p>
            <p className="font-semibold text-lg">{selectedRide.price}</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 pb-6 pt-4 border-t">
        <p className="text-center text-sm text-gray-500">
          You’ll be notified once a driver accepts your ride
        </p>
      </div>
      <button
        onClick={() => setWaitingForDriver(true)}
        className="fixed top-20 right-5 bg-black text-white px-4 py-2 z-50"
      >
        Show Waiting
      </button>
    </div>
  );
}

export default LookingForDriver;
