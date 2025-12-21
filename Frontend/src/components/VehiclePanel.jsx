import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

const rides = [
  {
    id: "bike",
    name: "Moto",
    capacity: 1,
    time: "1 min",
    price: "₹79.50",
    img: "https://cdn-icons-png.flaticon.com/512/2972/2972185.png",
    desc: "Quick & affordable bike rides",
  },
  {
    id: "auto",
    name: "Auto",
    capacity: 3,
    time: "2 mins",
    price: "₹99.00",
    img: "https://tse4.mm.bing.net/th/id/OIP.gERohywpalGF3NjolmHt5wHaE7?pid=Api&P=0&h=180",
    desc: "Budget-friendly auto rides",
  },
  {
    id: "car",
    name: "UberGo",
    capacity: 4,
    time: "3 mins",
    price: "₹139.89",
    img: "https://static.vecteezy.com/system/resources/previews/014/271/068/original/isometric-vehicle-3d-render-png.png",
    desc: "Affordable, compact rides",
  },
];

function VehiclePanel({ setVehiclePanel }) {
  const [selectedRide, setSelectedRide] = useState("car");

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
            onClick={() => setSelectedRide(ride.id)}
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
