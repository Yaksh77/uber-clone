import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

function VehiclePanel({
  rides,
  selectedRide,
  setSelectedRide,
  setConfirmRidePanel,
  setVehiclePanel,
}) {
  return (
    <>
      <div
        onClick={() => setVehiclePanel(false)}
        className="flex justify-center py-2 cursor-pointer"
      >
        <IoIosArrowDown className="text-2xl text-gray-500" />
      </div>
      <h4 className="text-lg font-semibold mb-3 text-center">Choose a ride</h4>
      <div className="space-y-3">
        {rides.map((ride) => (
          <div
            key={ride.id}
            onClick={() => {
              setSelectedRide(ride.id);
              setConfirmRidePanel(true);
            }}
            className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition
          ${
            selectedRide === ride.id
              ? "border-black bg-gray-100"
              : "border-gray-300"
          }`}
          >
            <img src={ride.img} alt={ride.name} className="h-12" />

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
              <p className="font-semibold">{ride.price}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default VehiclePanel;
