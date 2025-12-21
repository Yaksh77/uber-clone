import React, { useEffect } from "react";
import {
  FaCheckCircle,
  FaRoute,
  FaClock,
  FaRupeeSign,
  FaUser,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

/* ---------- STATIC DATA ---------- */

const trip = {
  passenger: {
    name: "Amit Patel",
    rating: 4.7,
  },
  distance: "12.6 km",
  duration: "28 mins",
  fare: "₹278",
};

/* ---------- COMPONENT ---------- */

function FinishRiding({ setShowFinishRide }) {
  const navigate = useNavigate();

  // Disable background scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const handleFinish = () => {
    setShowFinishRide(false);
    navigate("/captain-home");
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Success Icon */}
      <div className="flex flex-col items-center justify-center pt-12">
        <FaCheckCircle className="text-green-600 text-6xl mb-4" />
        <h2 className="text-2xl font-semibold">Trip Completed</h2>
        <p className="text-sm text-gray-500 mt-1">Ride finished successfully</p>
      </div>

      {/* Summary */}
      <div className="px-6 mt-10 space-y-5">
        {/* Passenger */}
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <div className="bg-gray-100 p-3 rounded-full">
            <FaUser />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold">{trip.passenger.name}</h4>
            <p className="text-sm text-gray-500">⭐ {trip.passenger.rating}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border rounded-2xl p-4 flex items-center gap-3">
            <FaRoute />
            <div>
              <p className="text-xs text-gray-500">Distance</p>
              <p className="font-semibold">{trip.distance}</p>
            </div>
          </div>

          <div className="border rounded-2xl p-4 flex items-center gap-3">
            <FaClock />
            <div>
              <p className="text-xs text-gray-500">Duration</p>
              <p className="font-semibold">{trip.duration}</p>
            </div>
          </div>
        </div>

        {/* Fare */}
        <div className="border rounded-2xl p-4 flex items-center gap-3">
          <FaRupeeSign />
          <div>
            <p className="text-xs text-gray-500">Total Fare</p>
            <p className="text-2xl font-semibold">{trip.fare}</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-auto px-6 pb-8">
        <button
          onClick={handleFinish}
          className="w-full bg-black text-white py-4 rounded-xl text-lg font-semibold"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
}

export default FinishRiding;
