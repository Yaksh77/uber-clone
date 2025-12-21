import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot, FaUser } from "react-icons/fa6";

/* ---------- STATIC DATA ---------- */

const driver = {
  name: "Rakesh Kumar",
  photo: "https://randomuser.me/api/portraits/men/32.jpg",
  vehicleName: "Swift Dzire",
  vehicleColor: "White",
  vehicleNumber: "GJ 01 AB 2345",
  eta: 3,
};

const selectedRide = {
  name: "UberGo",
  capacity: 4,
  price: "₹139.89",
  desc: "Affordable, compact rides",
  img: "https://static.vecteezy.com/system/resources/previews/014/271/068/original/isometric-vehicle-3d-render-png.png",
};

const pickup = "24B, Near Kapoor's Cafe, Ahmedabad";
const destination = "Iskcon Cross Road, Ahmedabad";

/* ---------- COMPONENT ---------- */

function WaitingForDriver() {
  return (
    <div className="bg-white rounded-t-3xl h-[85vh] flex flex-col shadow-2xl overflow-hidden">
      {/* Driver ETA */}
      <div className="px-4 pt-6">
        <h3 className="text-xl font-semibold text-center">
          Driver arriving soon
        </h3>
        <p className="text-sm text-gray-500 text-center mt-1">
          {driver.eta} minutes away
        </p>
      </div>

      {/* Driver Card */}
      <div className="px-4 mt-6">
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <img
            src={driver.photo}
            alt={driver.name}
            className="h-16 w-16 rounded-full object-cover"
          />

          <div className="flex-1">
            <h4 className="font-semibold text-lg">{driver.name}</h4>
            <p className="text-sm text-gray-500">
              {driver.vehicleColor} {driver.vehicleName}
            </p>
            <p className="text-sm font-medium">{driver.vehicleNumber}</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="bg-gray-100 p-3 rounded-full">
              <FaPhoneAlt />
            </div>
            <span className="text-xs text-gray-500">Call</span>
          </div>
        </div>
      </div>

      {/* Scrollable Ride Details */}
      <div className="flex-1 overflow-y-auto px-4 mt-6 space-y-5">
        {/* Pickup */}
        <div className="flex items-start gap-3">
          <FaLocationDot className="text-green-600 mt-1" />
          <p className="text-sm font-medium">{pickup}</p>
        </div>

        {/* Destination */}
        <div className="flex items-start gap-3">
          <FaLocationDot className="text-red-600 mt-1" />
          <p className="text-sm font-medium">{destination}</p>
        </div>

        {/* Ride Info */}
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <img src={selectedRide.img} alt="ride" className="h-14" />

          <div className="flex-1">
            <h4 className="font-semibold flex items-center gap-2">
              {selectedRide.name}
              <span className="flex items-center text-sm text-gray-600 gap-1">
                <FaUser /> {selectedRide.capacity}
              </span>
            </h4>
            <p className="text-xs text-gray-500">{selectedRide.desc}</p>
          </div>

          <div className="text-right font-semibold text-lg">
            {selectedRide.price}
          </div>
        </div>
      </div>

      {/* Cancel Button */}
      <div className="px-4 pb-6 pt-4 border-t">
        <button className="w-full bg-red-600 text-white py-4 rounded-xl text-lg font-medium">
          Cancel Ride
        </button>
      </div>
    </div>
  );
}

export default WaitingForDriver;
