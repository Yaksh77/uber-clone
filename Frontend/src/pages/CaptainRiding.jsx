import React, { useState } from "react";
import uber from "../assets/Uber-Logo.png";
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import FinishRiding from "../components/FinishRiding";

const distanceAway = "4 km";
const durationAway = "10 mins";

function CaptainRiding() {
  const navigate = useNavigate();
  const [showFinishRide, setShowFinishRide] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/captain-login");
  };

  const handleCompleteTrip = () => {
    setShowFinishRide(true);
  };

  return (
    <div className="h-screen w-full flex flex-col bg-black overflow-hidden relative">
      {/* Navbar */}
      <div className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-4 py-3 bg-white/90 backdrop-blur-md">
        <img src={uber} alt="Uber" className="w-16" />
        <h4 className="font-semibold text-base">Trip in progress</h4>
        <button
          onClick={handleLogout}
          className="p-2 rounded-full hover:bg-gray-200"
        >
          <FiLogOut className="text-xl" />
        </button>
      </div>

      {/* Map */}
      <div className="flex-1">
        <img
          src="https://i0.wp.com/www.techjunkie.com/wp-content/uploads/2019/04/change-location-in-uber.png?w=690&ssl=1"
          alt="map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Bottom Info */}
      <div className="bg-white rounded-t-3xl shadow-2xl px-6 py-5">
        <div className="text-center mb-4">
          <h3 className="text-2xl font-semibold">{distanceAway} away</h3>
          <p className="text-sm text-gray-500">
            Approx {durationAway} remaining
          </p>
        </div>

        <button
          onClick={handleCompleteTrip}
          className="w-full bg-black text-white py-4 rounded-xl text-lg font-semibold"
        >
          Complete Trip
        </button>
      </div>

      {/* 🔥 FINISH RIDE POPUP */}
      {showFinishRide && <FinishRiding setShowFinishRide={setShowFinishRide} />}
    </div>
  );
}

export default CaptainRiding;
