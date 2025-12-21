import React, { useRef, useState } from "react";
import { FaPowerOff, FaUser, FaCar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TripAnalysis from "../components/TripAnalysis";
import CaptainDetails from "../components/CaptainDetails";
import RidePopup from "../components/RidePopup";
import ConfirmedRidePopup from "../components/ConfirmedRidePopup";

const captain = {
  fullname: {
    firstname: "Rakesh",
    lastname: "Kumar",
  },
  email: "rakesh@gmail.com",
  status: "inactive",
  vehicle: {
    color: "White",
    plate: "GJ 01 AB 2345",
    capacity: 4,
    vehicleType: "car",
  },
  earnings: 1240,
};

function CaptainHome() {
  const [online, setOnline] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const analysisRef = useRef(null);
  const [ridePopup, setRidePopup] = useState(false);
  const ridePopupRef = useRef(null);
  const [confirmedRide, setConfirmedRide] = useState(false);
  const confirmedRideRef = useRef(null);

  useGSAP(() => {
    if (showAnalysis) {
      gsap.to(analysisRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(analysisRef.current, {
        y: "100%",
        duration: 0.35,
        ease: "power3.in",
      });
    }
  }, [showAnalysis]);

  useGSAP(() => {
    if (ridePopup) {
      gsap.to(ridePopupRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(ridePopupRef.current, {
        y: "100%",
        duration: 0.35,
        ease: "power3.in",
      });
    }
  }, [ridePopup]);

  useGSAP(() => {
    if (confirmedRide) {
      gsap.to(confirmedRideRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(confirmedRideRef.current, {
        y: "100%",
        duration: 0.35,
        ease: "power3.in",
      });
    }
  }, [confirmedRide]);

  return (
    <div className="h-screen w-full bg-gray-100 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-black text-white px-4 py-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          Hi, {captain.fullname.firstname} 👋
        </h2>

        <button
          onClick={() => setOnline(!online)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
            ${online ? "bg-green-500" : "bg-gray-700"}`}
        >
          <FaPowerOff />
          {online ? "Online" : "Offline"}
        </button>
      </div>

      {/* Map */}
      <div className="h-[45%] w-full">
        <img
          src="https://i0.wp.com/www.techjunkie.com/wp-content/uploads/2019/04/change-location-in-uber.png?w=690&ssl=1"
          alt="map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Bottom Panel */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-6 shadow-2xl p-4 overflow-y-auto">
        {/* Earnings */}
        <div className="bg-gray-100 rounded-2xl p-4 mb-4">
          <p className="text-sm text-gray-500">Today’s Earnings</p>
          <h3 className="text-2xl font-semibold">₹{captain.earnings}</h3>
        </div>

        {/* Captain Info */}
        <div className="flex items-center gap-4 border rounded-2xl p-4 mb-4">
          <div className="bg-gray-200 p-3 rounded-full">
            <FaUser />
          </div>

          <div className="flex-1">
            <h4 className="font-semibold">
              {captain.fullname.firstname} {captain.fullname.lastname}
            </h4>
            <p className="text-sm text-gray-500">{captain.email}</p>
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="border rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <FaCar />
            <h4 className="font-semibold capitalize">
              {captain.vehicle.vehicleType}
            </h4>
          </div>

          <p className="text-sm text-gray-600">
            {captain.vehicle.color} • {captain.vehicle.plate}
          </p>

          <p className="text-sm text-gray-600">
            Capacity: {captain.vehicle.capacity} passengers
          </p>
        </div>

        {/* Location */}
        <div className="border rounded-2xl p-4 mb-4 flex items-start gap-3">
          <FaLocationDot className="text-red-500 mt-1" />
          <div>
            <h4 className="font-semibold">Current Location</h4>
            <p className="text-sm text-gray-500">Ahmedabad, Gujarat</p>
          </div>
        </div>

        <button
          onClick={() => setShowAnalysis(true)}
          className="w-full bg-black text-white py-3 rounded-xl text-lg font-medium mt-3"
        >
          View Trip Analysis
        </button>

        {/* Temporary Ride Request */}
        <button
          onClick={() => setRidePopup(true)}
          className="w-full bg-black text-white py-3 rounded-xl text-lg font-medium mt-3"
        >
          Simulate Ride Request
        </button>

        {/* Ride Request Placeholder */}
        {online && (
          <div className="bg-green-50 border border-green-400 rounded-2xl p-4 text-center">
            <h4 className="font-semibold text-green-700">
              Waiting for ride requests...
            </h4>
            <p className="text-sm text-green-600 mt-1">
              Stay online to receive trips
            </p>
          </div>
        )}
      </div>
      <div
        ref={analysisRef}
        className="fixed bottom-0 left-0 w-full z-50"
        style={{ transform: "translateY(100%)" }}
      >
        <TripAnalysis setShowAnalysis={setShowAnalysis} />
      </div>
      {/* <div className="h-2/5 p-6">
        <CaptainDetails />
        </div> */}
      <div
        ref={ridePopupRef}
        className="fixed bottom-0 left-0 w-full z-50"
        style={{ transform: "translateY(100%)" }}
      >
        <RidePopup
          setRidePopup={setRidePopup}
          setConfirmedRide={setConfirmedRide}
        />
      </div>
      <div
        ref={confirmedRideRef}
        className="fixed bottom-0 left-0 w-full z-50"
        style={{ transform: "translateY(100%)" }}
      >
        <ConfirmedRidePopup setConfirmedRide={setConfirmedRide} />
      </div>
    </div>
  );
}

export default CaptainHome;
