import React from "react";
import { useNavigate } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot, FaUser } from "react-icons/fa6";

/* ---------- STATIC DATA ---------- */

const driver = {
  name: "Rakesh Kumar",
  photo: "https://randomuser.me/api/portraits/men/32.jpg",
  vehicleName: "Swift Dzire",
  vehicleColor: "White",
  vehicleNumber: "GJ 01 AB 2345",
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

function Riding() {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      {/* Map Section */}
      <div className="h-[55%] w-full shrink-0">
        <img
          src="https://i0.wp.com/www.techjunkie.com/wp-content/uploads/2019/04/change-location-in-uber.png?w=690&ssl=1"
          alt="map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Bottom Ride Info */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-6 shadow-2xl flex flex-col overflow-hidden">
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* Ride Status */}
          <h3 className="text-xl font-semibold text-center mb-2">
            On the way to destination
          </h3>
          <p className="text-sm text-gray-500 text-center mb-4">
            Enjoy your ride 🚗
          </p>

          {/* Driver Card */}
          <div className="flex items-center gap-4 border rounded-2xl p-4 mb-4">
            <img
              src={driver.photo}
              alt={driver.name}
              className="h-14 w-14 rounded-full object-cover"
            />

            <div className="flex-1">
              <h4 className="font-semibold">{driver.name}</h4>
              <p className="text-sm text-gray-500">
                {driver.vehicleColor} {driver.vehicleName}
              </p>
              <p className="text-sm font-medium">{driver.vehicleNumber}</p>
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="bg-gray-100 p-3 rounded-full">
                <FaPhoneAlt />
              </div>
              <span className="text-xs text-gray-500">Call</span>
            </div>
          </div>

          {/* Route Info */}
          <div className="space-y-3 mb-4">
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
            <img src={selectedRide.img} alt="ride" className="h-12" />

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

        {/* Go Home Button */}
        <div className="border-t p-4">
          <button
            onClick={() => navigate("/home")}
            className="w-full bg-black text-white py-3 rounded-xl text-lg font-medium"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default Riding;
