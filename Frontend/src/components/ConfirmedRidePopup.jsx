import React, { useEffect, useState } from "react";
import { FaLocationDot, FaUser, FaRoute, FaClock } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

/* ---------- STATIC DATA ---------- */

const captain = {
  name: "Rakesh Kumar",
  photo: "https://randomuser.me/api/portraits/men/45.jpg",
  vehicle: {
    name: "Swift Dzire",
    color: "White",
    plate: "GJ 01 AB 2345",
  },
};

const ride = {
  passenger: {
    name: "Amit Patel",
    rating: 4.7,
  },
  pickup: "24B, Near Kapoor's Cafe, Ahmedabad",
  destination: "Iskcon Cross Road, Ahmedabad",
  distance: "12.6 km",
  duration: "28 mins",
  fare: "₹278",
};

const CORRECT_OTP = "1234"; // static OTP for now

/* ---------- COMPONENT ---------- */

function ConfirmedRidePopup({ setConfirmedRide }) {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const handleVerifyOtp = () => {
    if (otp === CORRECT_OTP) {
      setOtpVerified(true);
      setError("");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="bg-white rounded-t-3xl h-[90vh] shadow-2xl flex flex-col overflow-hidden">
      {/* Handle */}
      <div className="flex justify-center pt-3">
        <div className="h-1 w-12 bg-gray-300 rounded-full" />
      </div>

      {/* Header */}
      <div className="px-4 pt-4">
        <h3 className="text-xl font-semibold text-center">Ride Confirmed ✅</h3>
        <p className="text-sm text-gray-500 text-center mt-1">
          Verify OTP to start the ride
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 mt-6 space-y-5">
        {/* Captain */}
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <img
            src={captain.photo}
            alt={captain.name}
            className="h-14 w-14 rounded-full"
          />
          <div className="flex-1">
            <h4 className="font-semibold">{captain.name}</h4>
            <p className="text-sm text-gray-500">
              {captain.vehicle.color} {captain.vehicle.name}
            </p>
            <p className="text-sm font-medium">{captain.vehicle.plate}</p>
          </div>
        </div>

        {/* Passenger */}
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <div className="bg-gray-200 p-3 rounded-full">
            <FaUser />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold">{ride.passenger.name}</h4>
            <p className="text-sm text-gray-500">⭐ {ride.passenger.rating}</p>
          </div>
        </div>

        {/* Locations */}
        <div className="flex items-start gap-3">
          <FaLocationDot className="text-green-600 mt-1" />
          <p className="text-sm font-medium">{ride.pickup}</p>
        </div>

        <div className="flex items-start gap-3">
          <FaLocationDot className="text-red-600 mt-1" />
          <p className="text-sm font-medium">{ride.destination}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border rounded-2xl p-4 flex gap-3 items-center">
            <FaRoute />
            <div>
              <p className="text-xs text-gray-500">Distance</p>
              <p className="font-semibold">{ride.distance}</p>
            </div>
          </div>

          <div className="border rounded-2xl p-4 flex gap-3 items-center">
            <FaClock />
            <div>
              <p className="text-xs text-gray-500">Duration</p>
              <p className="font-semibold">{ride.duration}</p>
            </div>
          </div>
        </div>

        {/* OTP SECTION */}
        <div className="border rounded-2xl p-4">
          <p className="text-sm font-medium mb-2">Enter 4-digit OTP</p>

          <input
            type="text"
            maxLength={4}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 text-center text-lg tracking-widest focus:outline-none"
            placeholder="••••"
          />

          {error && <p className="text-sm text-red-600 mt-2">{error}</p>}

          {!otpVerified && (
            <button
              onClick={handleVerifyOtp}
              className="w-full mt-3 bg-gray-900 text-white py-2 rounded-xl"
            >
              Verify OTP
            </button>
          )}

          {otpVerified && (
            <p className="text-green-600 text-sm mt-3 text-center">
              OTP verified successfully ✅
            </p>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 pb-6 pt-4 border-t">
        <button
          disabled={!otpVerified}
          onClick={() => navigate("/captain-riding")}
          className={`w-full py-3 rounded-xl text-lg font-medium mb-2 ${
            otpVerified ? "bg-black text-white" : "bg-gray-300 text-gray-500"
          }`}
        >
          Start Ride
        </button>

        <button
          onClick={() => setConfirmedRide(false)}
          className="w-full bg-red-600 text-white py-3 rounded-xl text-lg font-medium"
        >
          Cancel Ride
        </button>
      </div>
    </div>
  );
}

export default ConfirmedRidePopup;
