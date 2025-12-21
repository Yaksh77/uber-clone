import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { FaRoute, FaClock } from "react-icons/fa";

function RidePopup({ setRidePopup, setConfirmedRide }) {
  /* ---------- STATIC RIDE DATA ---------- */
  const ride = {
    pickup: "24B, Near Kapoor's Cafe, Ahmedabad",
    destination: "Iskcon Cross Road, Ahmedabad",
    distance: "12.6 km",
    duration: "28 mins",
    fare: "₹278",
  };

  return (
    <div className="bg-white rounded-t-3xl h-[60vh] shadow-2xl flex flex-col">
      {/* Header */}
      <div className="px-4 pt-5">
        <h3 className="text-xl font-semibold text-center">
          New Ride Request 🚕
        </h3>
        <p className="text-sm text-gray-500 text-center mt-1">
          You have a new trip request
        </p>
      </div>

      {/* Ride Info */}
      <div className="flex-1 overflow-y-auto px-4 mt-6 space-y-5">
        {/* Pickup */}
        <div className="flex items-start gap-3">
          <FaLocationDot className="text-green-600 mt-1" />
          <div>
            <p className="text-xs text-gray-500">Pickup</p>
            <p className="text-sm font-medium">{ride.pickup}</p>
          </div>
        </div>

        {/* Destination */}
        <div className="flex items-start gap-3">
          <FaLocationDot className="text-red-600 mt-1" />
          <div>
            <p className="text-xs text-gray-500">Destination</p>
            <p className="text-sm font-medium">{ride.destination}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border rounded-2xl p-4 flex items-center gap-3">
            <FaRoute />
            <div>
              <p className="text-xs text-gray-500">Distance</p>
              <p className="font-semibold">{ride.distance}</p>
            </div>
          </div>

          <div className="border rounded-2xl p-4 flex items-center gap-3">
            <FaClock />
            <div>
              <p className="text-xs text-gray-500">Duration</p>
              <p className="font-semibold">{ride.duration}</p>
            </div>
          </div>
        </div>

        {/* Fare */}
        <div className="border rounded-2xl p-4 mb-3">
          <p className="text-xs text-gray-500">Estimated Fare</p>
          <p className="text-2xl font-semibold">{ride.fare}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 pb-6 pt-4 border-t grid grid-cols-2 gap-4">
        <button
          onClick={() => setRidePopup(false)}
          className="bg-gray-200 text-black py-3 rounded-xl text-lg font-medium"
        >
          Reject
        </button>

        <button
          onClick={() => {
            setRidePopup(false);
            setConfirmedRide(true);
          }}
          className="bg-black text-white py-3 rounded-xl text-lg font-medium"
        >
          Accept
        </button>
      </div>
    </div>
  );
}

export default RidePopup;
