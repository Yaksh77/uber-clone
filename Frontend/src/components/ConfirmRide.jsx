import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FaLocationDot, FaUser } from "react-icons/fa6";

function ConfirmRide({
  rides,
  selectedRide,
  pickup,
  destination,
  setConfirmRidePanel,
  setLookingForDriver,
}) {
  const ride = rides.find((r) => r.id === selectedRide);
  if (!ride) return null;

  return (
    <div className="bg-white rounded-t-3xl h-[85vh] flex flex-col shadow-2xl">
      {/* Drag / Close Handle */}
      <div
        onClick={() => setConfirmRidePanel(false)}
        className="flex justify-center py-3 cursor-pointer"
      >
        <IoIosArrowDown className="text-2xl text-gray-500" />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4">
        <h3 className="text-xl font-semibold mb-6 text-center">
          Confirm your ride
        </h3>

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

        {/* Ride Card */}
        <div className="flex items-center gap-4 border rounded-2xl p-4 mb-6">
          <img src={ride.img} alt={ride.name} className="h-16" />

          <div className="flex-1">
            <h4 className="font-semibold flex items-center gap-2">
              {ride.name}
              <span className="flex items-center text-sm text-gray-600 gap-1">
                <FaUser /> {ride.capacity}
              </span>
            </h4>
            <p className="text-xs text-gray-500">{ride.desc}</p>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-600">{ride.time}</p>
            <p className="font-semibold text-lg">{ride.price}</p>
          </div>
        </div>

        {/* Payment Placeholder */}
        <div className="border rounded-2xl p-4 mb-6">
          <h4 className="font-medium mb-1">Payment</h4>
          <p className="text-sm text-gray-600">Cash</p>
        </div>
      </div>

      {/* Sticky Confirm Button */}
      <div className="px-4 pb-5 pt-3 border-t">
        <button
          className="w-full bg-black text-white py-4 rounded-xl text-lg font-medium"
          onClick={() => {
            setConfirmRidePanel(false);
            setLookingForDriver(true);
          }}
        >
          Confirm Ride
        </button>
      </div>
    </div>
  );
}

export default ConfirmRide;
