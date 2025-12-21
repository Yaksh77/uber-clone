import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FaClock, FaRoute, FaMoneyBillWave } from "react-icons/fa";

function TripAnalysis({ setShowAnalysis }) {
  return (
    <div className="bg-white rounded-t-3xl h-[55vh] shadow-2xl flex flex-col">
      {/* Drag / Close */}
      <div
        onClick={() => setShowAnalysis(false)}
        className="flex justify-center py-3 cursor-pointer"
      >
        <IoIosArrowDown className="text-2xl text-gray-500" />
      </div>

      <h3 className="text-xl font-semibold text-center mb-4">Trip Analysis</h3>

      {/* Stats */}
      <div className="px-4 space-y-4">
        {/* Time */}
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <div className="bg-gray-100 p-3 rounded-full">
            <FaClock />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Time</p>
            <p className="font-semibold text-lg">28 minutes</p>
          </div>
        </div>

        {/* Distance */}
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <div className="bg-gray-100 p-3 rounded-full">
            <FaRoute />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Distance</p>
            <p className="font-semibold text-lg">12.6 km</p>
          </div>
        </div>

        {/* Earnings */}
        <div className="flex items-center gap-4 border rounded-2xl p-4">
          <div className="bg-gray-100 p-3 rounded-full">
            <FaMoneyBillWave />
          </div>
          <div>
            <p className="text-sm text-gray-500">Trip Earnings</p>
            <p className="font-semibold text-lg">₹278</p>
          </div>
        </div>

        {/* Notes */}
        <div className="border rounded-2xl p-4">
          <p className="text-sm text-gray-500 mb-1">Notes</p>
          <p className="text-sm">
            Passenger requested AC ON and prefers silent ride.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-auto px-4 pb-5">
        <button
          onClick={() => setShowAnalysis(false)}
          className="w-full bg-black text-white py-3 rounded-xl text-lg font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default TripAnalysis;
